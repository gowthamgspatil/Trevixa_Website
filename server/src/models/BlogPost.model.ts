import pool from '../config/postgres.js';
import { mockDb } from '../config/database-mock.js';

const useMock = process.env.USE_MOCK_DB === 'true';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  author_id: string;
  featured_image_url?: string;
  category?: string;
  tags: string[];
  status: string;
  published_at?: Date;
  views_count: number;
  likes_count: number;
  reading_time_minutes?: number;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  created_at: Date;
  updated_at: Date;
}

export const blogPostQueries = {
  findById: async (id: string) => {
    if (useMock) {
      const doc = await mockDb.findById('blog_posts', id);
      return doc || null;
    }
    const result = await pool.query(
      `SELECT * FROM blog_posts WHERE id = $1`,
      [id]
    );
    return result.rows[0];
  },

  findBySlug: async (slug: string) => {
    if (useMock) {
      const doc = await mockDb.findOne('blog_posts', { slug, status: 'published' });
      if (doc) {
        await mockDb.updateOne('blog_posts', { _id: doc._id }, { views_count: (doc.views_count || 0) + 1 });
      }
      return doc || null;
    }
    const result = await pool.query(
      `SELECT * FROM blog_posts WHERE slug = $1 AND status = 'published'`,
      [slug]
    );
    if (result.rows.length > 0) {
      await pool.query(
        `UPDATE blog_posts SET views_count = views_count + 1 WHERE id = $1`,
        [result.rows[0].id]
      );
    }
    return result.rows[0];
  },

  findPublished: async (limit = 10, offset = 0) => {
    if (useMock) {
      const all = await mockDb.findAll('blog_posts');
      const published = all.filter(p => p.status === 'published');
      const sorted = published.sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime());
      return sorted.slice(offset, offset + limit);
    }
    const result = await pool.query(
      `SELECT * FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  },

  findByCategory: async (category: string, limit = 10, offset = 0) => {
    if (useMock) {
      const all = await mockDb.findAll('blog_posts', { category, status: 'published' } as any);
      const sorted = all.sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime());
      return sorted.slice(offset, offset + limit);
    }
    const result = await pool.query(
      `SELECT * FROM blog_posts WHERE category = $1 AND status = 'published' 
       ORDER BY published_at DESC LIMIT $2 OFFSET $3`,
      [category, limit, offset]
    );
    return result.rows;
  },

  findByAuthor: async (authorId: string, limit = 20, offset = 0) => {
    if (useMock) {
      const all = await mockDb.findAll('blog_posts', { author_id: authorId } as any);
      const sorted = all.sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime());
      return sorted.slice(offset, offset + limit);
    }
    const result = await pool.query(
      `SELECT * FROM blog_posts WHERE author_id = $1 ORDER BY published_at DESC LIMIT $2 OFFSET $3`,
      [authorId, limit, offset]
    );
    return result.rows;
  },

  create: async (postData: Partial<BlogPost>) => {
    if (useMock) {
      const now = new Date();
      const doc = await mockDb.createDocument('blog_posts', {
        title: postData.title,
        slug: (postData.slug || '').toString(),
        content: postData.content,
        excerpt: postData.excerpt || null,
        author_id: postData.author_id,
        featured_image_url: postData.featured_image_url || null,
        category: postData.category || null,
        tags: postData.tags || [],
        status: postData.status || 'draft',
        published_at: postData.published_at || null,
        reading_time_minutes: postData.reading_time_minutes || null,
        seo_title: postData.seo_title || null,
        seo_description: postData.seo_description || null,
        seo_keywords: postData.seo_keywords || null,
        views_count: 0,
        likes_count: 0,
        created_at: now,
        updated_at: now
      });
      return doc;
    }
    const result = await pool.query(
      `INSERT INTO blog_posts (title, slug, content, excerpt, author_id, featured_image_url,
                               category, tags, status, published_at, reading_time_minutes,
                               seo_title, seo_description, seo_keywords)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10, $11, $12, $13, $14)
       RETURNING *`,
      [
        postData.title,
        postData.slug,
        postData.content,
        postData.excerpt || null,
        postData.author_id,
        postData.featured_image_url || null,
        postData.category || null,
        JSON.stringify(postData.tags || []),
        postData.status || 'draft',
        postData.published_at || null,
        postData.reading_time_minutes || null,
        postData.seo_title || null,
        postData.seo_description || null,
        postData.seo_keywords || null
      ]
    );
    return result.rows[0];
  },

  update: async (id: string, updates: Partial<BlogPost>) => {
    if (useMock) {
      const updated = await mockDb.updateOne('blog_posts', { _id: id }, updates);
      return updated || null;
    }
    const fields = Object.keys(updates).filter(key => updates[key as keyof typeof updates] !== undefined);
    if (fields.length === 0) return null;

    const setClause = fields.map((field, i) => {
      if (field === 'tags') return `${field} = $${i + 1}::jsonb`;
      return `${field} = $${i + 1}`;
    }).join(', ');

    const values = fields.map(field => {
      const val = updates[field as keyof typeof updates];
      if (field === 'tags') return JSON.stringify(val);
      return val;
    });
    values.push(id);

    const result = await pool.query(
      `UPDATE blog_posts SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $${fields.length + 1}
       RETURNING *`,
      values
    );
    return result.rows[0];
  },

  incrementLikes: async (id: string) => {
    if (useMock) {
      const doc = await mockDb.findById('blog_posts', id);
      if (doc) {
        await mockDb.updateOne('blog_posts', { _id: id }, { likes_count: (doc.likes_count || 0) + 1 });
      }
      return;
    }
    await pool.query(
      `UPDATE blog_posts SET likes_count = likes_count + 1, updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [id]
    );
  },

  delete: async (id: string) => {
    if (useMock) {
      await mockDb.updateOne('blog_posts', { _id: id }, { status: 'archived' });
      return;
    }
    await pool.query(
      `UPDATE blog_posts SET status = 'archived', updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [id]
    );
  },

  search: async (query: string, limit = 10) => {
    if (useMock) {
      const q = (query || '').toLowerCase();
      const all = await mockDb.findAll('blog_posts');
      const filtered = all.filter(p => p.status === 'published' && (
        (p.title || '').toLowerCase().includes(q) ||
        (p.content || '').toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q)
      ))
      .sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime())
      .slice(0, limit);
      return filtered;
    }
    const result = await pool.query(
      `SELECT * FROM blog_posts WHERE status = 'published' 
       AND (title ILIKE $1 OR content ILIKE $1 OR excerpt ILIKE $1)
       ORDER BY published_at DESC LIMIT $2`,
      [`%${query}%`, limit]
    );
    return result.rows;
  }
};
