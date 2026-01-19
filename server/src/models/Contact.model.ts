import pool from '../config/postgres.js';
import { mockDb } from '../config/database-mock.js';

const useMock = process.env.USE_MOCK_DB === 'true';

export interface ContactSubmission {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  type: string;
  status: string;
  assigned_to?: string;
  response_sent_at?: Date;
  created_at: Date;
  updated_at: Date;
}

export const contactQueries = {
  create: async (contactData: Partial<ContactSubmission>) => {
    if (useMock) {
      const now = new Date();
      const doc = await mockDb.createDocument('contact_submissions', {
        first_name: contactData.first_name,
        last_name: contactData.last_name,
        email: contactData.email,
        phone: contactData.phone || null,
        company: contactData.company || null,
        subject: contactData.subject,
        message: contactData.message,
        type: contactData.type || 'general',
        status: 'new',
        created_at: now,
        updated_at: now
      });
      return doc;
    }
    const result = await pool.query(
      `INSERT INTO contact_submissions (first_name, last_name, email, phone, company, subject, message, type, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        contactData.first_name,
        contactData.last_name,
        contactData.email,
        contactData.phone || null,
        contactData.company || null,
        contactData.subject,
        contactData.message,
        contactData.type || 'general',
        'new'
      ]
    );
    return result.rows[0];
  },

  findById: async (id: string) => {
    if (useMock) {
      const doc = await mockDb.findById('contact_submissions', id);
      return doc || null;
    }
    const result = await pool.query(
      `SELECT * FROM contact_submissions WHERE id = $1`,
      [id]
    );
    return result.rows[0];
  },

  findAll: async (limit = 20, offset = 0, status?: string) => {
    if (useMock) {
      const all = await mockDb.findAll('contact_submissions', status ? ({ status } as any) : {} as any);
      const sorted = all.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      return sorted.slice(offset, offset + limit);
    }
    let query = `SELECT * FROM contact_submissions`;
    const params: any[] = [];

    if (status) {
      query += ` WHERE status = $1`;
      params.push(status);
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit, offset);

    const result = await pool.query(query, params);
    return result.rows;
  },

  update: async (id: string, updates: Partial<ContactSubmission>) => {
    if (useMock) {
      const updated = await mockDb.updateOne('contact_submissions', { _id: id }, updates);
      return updated || null;
    }
    const fields = Object.keys(updates).filter(key => updates[key as keyof typeof updates] !== undefined);
    if (fields.length === 0) return null;

    const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(', ');
    const values = fields.map(field => updates[field as keyof typeof updates]);
    values.push(id);

    const result = await pool.query(
      `UPDATE contact_submissions SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $${fields.length + 1}
       RETURNING *`,
      values
    );
    return result.rows[0];
  },

  updateStatus: async (id: string, status: string, assignedTo?: string) => {
    if (useMock) {
      const updated = await mockDb.updateOne('contact_submissions', { _id: id }, { status, assigned_to: assignedTo || null });
      return updated || null;
    }
    const result = await pool.query(
      `UPDATE contact_submissions SET status = $1, assigned_to = $2, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $3
       RETURNING *`,
      [status, assignedTo || null, id]
    );
    return result.rows[0];
  },

  count: async (status?: string) => {
    if (useMock) {
      const all = await mockDb.findAll('contact_submissions');
      const filtered = status ? all.filter(s => s.status === status) : all;
      return filtered.length;
    }
    let query = `SELECT COUNT(*) as total FROM contact_submissions`;
    const params: any[] = [];

    if (status) {
      query += ` WHERE status = $1`;
      params.push(status);
    }

    const result = await pool.query(query, params);
    return parseInt(result.rows[0].total, 10);
  },

  delete: async (id: string) => {
    if (useMock) {
      await mockDb.deleteOne('contact_submissions', { _id: id });
      return;
    }
    await pool.query(
      `DELETE FROM contact_submissions WHERE id = $1`,
      [id]
    );
  }
};
