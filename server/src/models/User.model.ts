import pool from '../config/postgres.js';
import { mockDb } from '../config/database-mock.js';

const useMock = process.env.USE_MOCK_DB === 'true';

export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  company?: string;
  avatar_url?: string;
  email_verified: boolean;
  role: 'user' | 'admin' | 'enterprise';
  subscription_tier: 'free' | 'pro' | 'enterprise';
  subscription_expires_at?: Date;
  status: 'active' | 'suspended' | 'deleted';
  created_at: Date;
  updated_at: Date;
}

export const userQueries = {
  findById: async (id: string) => {
    if (useMock) {
      const doc = await mockDb.findById('users', id);
      if (!doc) return null;
      return mapMockToUser(doc);
    }
    const result = await pool.query(
      `SELECT id, email, first_name, last_name, phone, company, avatar_url, 
              email_verified, role, subscription_tier, subscription_expires_at, 
              status, created_at, updated_at FROM users WHERE id = $1 AND deleted_at IS NULL`,
      [id]
    );
    return result.rows[0];
  },

  findByEmail: async (email: string) => {
    if (useMock) {
      const doc = await mockDb.findOne('users', { email: email.toLowerCase(), deleted_at: null });
      return doc ? mapMockToUser(doc) : null;
    }
    const result = await pool.query(
      `SELECT * FROM users WHERE email = $1 AND deleted_at IS NULL`,
      [email.toLowerCase()]
    );
    return result.rows[0];
  },

  create: async (userData: Partial<User> & { password_hash: string }) => {
    if (useMock) {
      const now = new Date();
      const doc = await mockDb.createDocument('users', {
        email: (userData.email || '').toLowerCase(),
        password_hash: userData.password_hash,
        first_name: userData.first_name || null,
        last_name: userData.last_name || null,
        phone: userData.phone || null,
        company: userData.company || null,
        avatar_url: userData.avatar_url || null,
        email_verified: false,
        role: userData.role || 'user',
        subscription_tier: userData.subscription_tier || 'free',
        subscription_expires_at: null,
        status: userData.status || 'active',
        deleted_at: null,
        created_at: now,
        updated_at: now
      });
      return mapMockToUser(doc);
    }
    const result = await pool.query(
      `INSERT INTO users (email, password_hash, first_name, last_name, phone, company, role, subscription_tier, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, email, first_name, last_name, phone, company, avatar_url, email_verified, 
                 role, subscription_tier, subscription_expires_at, status, created_at, updated_at`,
      [
        userData.email?.toLowerCase(),
        userData.password_hash,
        userData.first_name || null,
        userData.last_name || null,
        userData.phone || null,
        userData.company || null,
        userData.role || 'user',
        userData.subscription_tier || 'free',
        userData.status || 'active'
      ]
    );
    return result.rows[0];
  },

  update: async (id: string, updates: Partial<User>) => {
    if (useMock) {
      const updated = await mockDb.updateOne('users', { _id: id }, updates);
      return updated ? mapMockToUser(updated) : null;
    }
    const fields = Object.keys(updates).filter(key => updates[key as keyof typeof updates] !== undefined);
    if (fields.length === 0) return null;

    const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(', ');
    const values = fields.map(field => updates[field as keyof typeof updates]);
    values.push(id);

    const result = await pool.query(
      `UPDATE users SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $${fields.length + 1} AND deleted_at IS NULL
       RETURNING id, email, first_name, last_name, phone, company, avatar_url, 
                 email_verified, role, subscription_tier, subscription_expires_at, status, created_at, updated_at`,
      values
    );
    return result.rows[0];
  },

  setEmailVerification: async (email: string, token: string, expiresAt: Date) => {
    if (useMock) {
      const user = await userQueries.findByEmail(email);
      if (user) {
        await mockDb.updateOne('users', { _id: user.id }, { email_verification_token: token, email_verification_expires_at: expiresAt });
      }
      return;
    }
    await pool.query(
      `UPDATE users SET email_verification_token = $1, email_verification_expires_at = $2 
       WHERE email = $3`,
      [token, expiresAt, email.toLowerCase()]
    );
  },

  verifyEmail: async (email: string) => {
    if (useMock) {
      const user = await userQueries.findByEmail(email);
      if (!user) return null;
      const updated = await mockDb.updateOne('users', { _id: user.id }, { email_verified: true, email_verification_token: null, email_verification_expires_at: null });
      return updated ? { id: user.id, email: user.email, email_verified: true } : null;
    }
    const result = await pool.query(
      `UPDATE users SET email_verified = true, email_verification_token = NULL, 
                        email_verification_expires_at = NULL, updated_at = CURRENT_TIMESTAMP
       WHERE email = $1
       RETURNING id, email, email_verified`,
      [email.toLowerCase()]
    );
    return result.rows[0];
  },

  setPasswordResetToken: async (email: string, token: string, expiresAt: Date) => {
    if (useMock) {
      const user = await userQueries.findByEmail(email);
      if (user) {
        await mockDb.updateOne('users', { _id: user.id }, { password_reset_token: token, password_reset_expires_at: expiresAt });
      }
      return;
    }
    await pool.query(
      `UPDATE users SET password_reset_token = $1, password_reset_expires_at = $2 
       WHERE email = $3`,
      [token, expiresAt, email.toLowerCase()]
    );
  },

  resetPassword: async (token: string, newPasswordHash: string) => {
    if (useMock) {
      const user = await mockDb.findOne('users', { password_reset_token: token });
      if (!user) return null;
      if (user.password_reset_expires_at && new Date(user.password_reset_expires_at) <= new Date()) return null;
      const updated = await mockDb.updateOne('users', { _id: user._id }, { password_hash: newPasswordHash, password_reset_token: null, password_reset_expires_at: null });
      return updated ? { id: updated._id, email: updated.email } : null;
    }
    const result = await pool.query(
      `UPDATE users SET password_hash = $1, password_reset_token = NULL, 
                        password_reset_expires_at = NULL, updated_at = CURRENT_TIMESTAMP
       WHERE password_reset_token = $2 AND password_reset_expires_at > CURRENT_TIMESTAMP
       RETURNING id, email`,
      [newPasswordHash, token]
    );
    return result.rows[0];
  },

  delete: async (id: string) => {
    if (useMock) {
      await mockDb.updateOne('users', { _id: id }, { deleted_at: new Date(), status: 'deleted' });
      return;
    }
    await pool.query(
      `UPDATE users SET deleted_at = CURRENT_TIMESTAMP, status = 'deleted', updated_at = CURRENT_TIMESTAMP 
       WHERE id = $1`,
      [id]
    );
  },

  list: async (limit = 20, offset = 0, role?: string) => {
    if (useMock) {
      const all = await mockDb.findAll('users', role ? { role, deleted_at: null } as any : {} as any);
      const active = all.filter(u => !u.deleted_at);
      const sorted = active.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      return sorted.slice(offset, offset + limit).map(mapMockToUser);
    }
    let query = `SELECT id, email, first_name, last_name, phone, company, avatar_url, 
                        email_verified, role, subscription_tier, subscription_expires_at, 
                        status, created_at, updated_at FROM users WHERE deleted_at IS NULL`;
    const params: any[] = [];

    if (role) {
      query += ` AND role = $1`;
      params.push(role);
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);
    return result.rows;
  },

  count: async () => {
    if (useMock) {
      const all = await mockDb.findAll('users');
      return all.filter(u => !u.deleted_at).length;
    }
    const result = await pool.query(
      `SELECT COUNT(*) as total FROM users WHERE deleted_at IS NULL`
    );
    return parseInt(result.rows[0].total, 10);
  }
};

function mapMockToUser(doc: any): User {
  return {
    id: doc._id,
    email: doc.email,
    first_name: doc.first_name || null,
    last_name: doc.last_name || null,
    phone: doc.phone || null,
    company: doc.company || null,
    avatar_url: doc.avatar_url || null,
    email_verified: !!doc.email_verified,
    role: doc.role || 'user',
    subscription_tier: doc.subscription_tier || 'free',
    subscription_expires_at: doc.subscription_expires_at || null,
    status: doc.status || 'active',
    created_at: doc.created_at || new Date(),
    updated_at: doc.updated_at || new Date(),
  };
}
