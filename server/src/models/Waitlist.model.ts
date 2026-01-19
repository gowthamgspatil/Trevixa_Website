import pool from '../config/postgres.js';

export interface WaitlistEntry {
  id: string;
  email: string;
  first_name?: string;
  company?: string;
  position: number;
  status: string;
  referred_by?: string;
  created_at: Date;
  updated_at: Date;
}

export const waitlistQueries = {
  create: async (entry: Partial<WaitlistEntry>) => {
    const result = await pool.query(
      `INSERT INTO waitlist_entries (email, first_name, company, status, referred_by)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        entry.email?.toLowerCase(),
        entry.first_name || null,
        entry.company || null,
        'active',
        entry.referred_by || null
      ]
    );
    return result.rows[0];
  },

  findByEmail: async (email: string) => {
    const result = await pool.query(
      `SELECT * FROM waitlist_entries WHERE email = $1 AND status = 'active'`,
      [email.toLowerCase()]
    );
    return result.rows[0];
  },

  findAll: async (limit = 50, offset = 0, status = 'active') => {
    const result = await pool.query(
      `SELECT * FROM waitlist_entries WHERE status = $1 ORDER BY position ASC LIMIT $2 OFFSET $3`,
      [status, limit, offset]
    );
    return result.rows;
  },

  getPosition: async (email: string) => {
    const result = await pool.query(
      `SELECT position FROM waitlist_entries WHERE email = $1 AND status = 'active'`,
      [email.toLowerCase()]
    );
    return result.rows[0]?.position || null;
  },

  updateStatus: async (email: string, status: string) => {
    const result = await pool.query(
      `UPDATE waitlist_entries SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE email = $2
       RETURNING *`,
      [status, email.toLowerCase()]
    );
    return result.rows[0];
  },

  count: async (status = 'active') => {
    const result = await pool.query(
      `SELECT COUNT(*) as total FROM waitlist_entries WHERE status = $1`,
      [status]
    );
    return parseInt(result.rows[0].total, 10);
  },

  delete: async (email: string) => {
    await pool.query(
      `UPDATE waitlist_entries SET status = 'unsubscribed', updated_at = CURRENT_TIMESTAMP WHERE email = $1`,
      [email.toLowerCase()]
    );
  }
};
