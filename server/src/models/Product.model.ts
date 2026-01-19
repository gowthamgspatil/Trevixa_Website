import pool from '../config/postgres.js';
import { mockDb } from '../config/database-mock.js';

const useMock = process.env.USE_MOCK_DB === 'true';

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description?: string;
  icon_url?: string;
  category: string;
  features: any[];
  pricing_model: string;
  base_price?: number;
  pricing_details: any;
  documentation_url?: string;
  demo_url?: string;
  status: string;
  display_order: number;
  created_at: Date;
  updated_at: Date;
}

export const productQueries = {
  findById: async (id: string) => {
    if (useMock) {
      const doc = await mockDb.findById('products', id);
      return doc && doc.status === 'active' ? doc : null;
    }
    const result = await pool.query(
      `SELECT * FROM products WHERE id = $1 AND status = 'active'`,
      [id]
    );
    return result.rows[0];
  },

  findBySlug: async (slug: string) => {
    if (useMock) {
      const doc = await mockDb.findOne('products', { slug, status: 'active' });
      return doc || null;
    }
    const result = await pool.query(
      `SELECT * FROM products WHERE slug = $1 AND status = 'active'`,
      [slug]
    );
    return result.rows[0];
  },

  findAll: async (limit = 50, offset = 0) => {
    if (useMock) {
      const all = await mockDb.findAll('products');
      const active = all.filter(p => p.status === 'active');
      const sorted = active.sort((a, b) => (a.display_order - b.display_order) || (new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
      return sorted.slice(offset, offset + limit);
    }
    const result = await pool.query(
      `SELECT * FROM products WHERE status = 'active' ORDER BY display_order ASC, created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  },

  findByCategory: async (category: string, limit = 20, offset = 0) => {
    if (useMock) {
      const all = await mockDb.findAll('products', { category, status: 'active' } as any);
      const sorted = all.sort((a, b) => a.display_order - b.display_order);
      return sorted.slice(offset, offset + limit);
    }
    const result = await pool.query(
      `SELECT * FROM products WHERE category = $1 AND status = 'active' ORDER BY display_order ASC LIMIT $2 OFFSET $3`,
      [category, limit, offset]
    );
    return result.rows;
  },

  create: async (productData: Partial<Product>) => {
    if (useMock) {
      const now = new Date();
      const doc = await mockDb.createDocument('products', {
        name: productData.name,
        slug: (productData.slug || '').toString(),
        description: productData.description,
        short_description: productData.short_description || null,
        icon_url: productData.icon_url || null,
        category: productData.category,
        features: productData.features || [],
        pricing_model: productData.pricing_model,
        base_price: productData.base_price || null,
        pricing_details: productData.pricing_details || {},
        documentation_url: productData.documentation_url || null,
        demo_url: productData.demo_url || null,
        status: productData.status || 'active',
        display_order: productData.display_order || 0,
        created_at: now,
        updated_at: now
      });
      return doc;
    }
    const result = await pool.query(
      `INSERT INTO products (name, slug, description, short_description, icon_url, category, 
                             features, pricing_model, base_price, pricing_details, 
                             documentation_url, demo_url, status, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
       RETURNING *`,
      [
        productData.name,
        productData.slug,
        productData.description,
        productData.short_description || null,
        productData.icon_url || null,
        productData.category,
        JSON.stringify(productData.features || []),
        productData.pricing_model,
        productData.base_price || null,
        JSON.stringify(productData.pricing_details || {}),
        productData.documentation_url || null,
        productData.demo_url || null,
        productData.status || 'active',
        productData.display_order || 0
      ]
    );
    return result.rows[0];
  },

  update: async (id: string, updates: Partial<Product>) => {
    if (useMock) {
      const updated = await mockDb.updateOne('products', { _id: id }, { ...updates });
      return updated || null;
    }
    const fields = Object.keys(updates).filter(key => updates[key as keyof typeof updates] !== undefined);
    if (fields.length === 0) return null;

    const setClause = fields.map((field, i) => {
      if (['features', 'pricing_details'].includes(field)) {
        return `${field} = $${i + 1}::jsonb`;
      }
      return `${field} = $${i + 1}`;
    }).join(', ');

    const values = fields.map(field => {
      const val = updates[field as keyof typeof updates];
      if (['features', 'pricing_details'].includes(field)) {
        return JSON.stringify(val);
      }
      return val;
    });
    values.push(id);

    const result = await pool.query(
      `UPDATE products SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $${fields.length + 1}
       RETURNING *`,
      values
    );
    return result.rows[0];
  },

  delete: async (id: string) => {
    if (useMock) {
      await mockDb.updateOne('products', { _id: id }, { status: 'inactive' });
      return;
    }
    await pool.query(
      `UPDATE products SET status = 'inactive', updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [id]
    );
  },

  count: async () => {
    if (useMock) {
      const all = await mockDb.findAll('products');
      return all.filter(p => p.status === 'active').length;
    }
    const result = await pool.query(
      `SELECT COUNT(*) as total FROM products WHERE status = 'active'`
    );
    return parseInt(result.rows[0].total, 10);
  }
};
