import { Router, Request, Response } from 'express';
import { blogPostQueries } from '../models/BlogPost.model.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

interface AuthRequest extends Request {
  user?: any;
}

// Get published blog posts
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;
    const category = req.query.category as string | undefined;

    let posts;
    if (category) {
      posts = await blogPostQueries.findByCategory(category, limit, offset);
    } else {
      posts = await blogPostQueries.findPublished(limit, offset);
    }

    return successResponse(res, {
      posts,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(posts.length / limit)
      }
    });
  } catch (error) {
    console.error('Get blog posts error:', error);
    return errorResponse(res, 'Failed to get blog posts', 500);
  }
});

// Get blog post by slug
router.get('/post/:slug', async (req: Request, res: Response) => {
  try {
    const post = await blogPostQueries.findBySlug(req.params.slug);
    if (!post) {
      return errorResponse(res, 'Post not found', 404);
    }
    return successResponse(res, { post });
  } catch (error) {
    console.error('Get blog post error:', error);
    return errorResponse(res, 'Failed to get blog post', 500);
  }
});

// Like blog post
router.post('/post/:id/like', async (req: Request, res: Response) => {
  try {
    await blogPostQueries.incrementLikes(req.params.id);
    return successResponse(res, { message: 'Post liked successfully' });
  } catch (error) {
    console.error('Like post error:', error);
    return errorResponse(res, 'Failed to like post', 500);
  }
});

// Search blog posts
router.get('/search/:query', async (req: Request, res: Response) => {
  try {
    const posts = await blogPostQueries.search(req.params.query);
    return successResponse(res, { posts });
  } catch (error) {
    console.error('Search error:', error);
    return errorResponse(res, 'Search failed', 500);
  }
});

// Admin: Create blog post
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    const { title, slug, content, excerpt, category, tags, seoTitle, seoDescription, seoKeywords } = req.body;

    const post = await blogPostQueries.create({
      title,
      slug,
      content,
      excerpt,
      author_id: req.user.userId,
      category,
      tags,
      status: 'draft',
      seo_title: seoTitle,
      seo_description: seoDescription,
      seo_keywords: seoKeywords
    });

    return successResponse(res, { post }, 201);
  } catch (error) {
    console.error('Create post error:', error);
    return errorResponse(res, 'Failed to create post', 500);
  }
});

// Admin: Update blog post
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    const post = await blogPostQueries.update(req.params.id, req.body);
    if (!post) {
      return errorResponse(res, 'Post not found', 404);
    }

    return successResponse(res, { post });
  } catch (error) {
    console.error('Update post error:', error);
    return errorResponse(res, 'Failed to update post', 500);
  }
});

// Admin: Publish blog post
router.post('/:id/publish', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    const post = await blogPostQueries.update(req.params.id, {
      status: 'published',
      published_at: new Date()
    });

    if (!post) {
      return errorResponse(res, 'Post not found', 404);
    }

    return successResponse(res, { post });
  } catch (error) {
    console.error('Publish post error:', error);
    return errorResponse(res, 'Failed to publish post', 500);
  }
});

// Admin: Delete blog post
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    await blogPostQueries.delete(req.params.id);
    return successResponse(res, { message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    return errorResponse(res, 'Failed to delete post', 500);
  }
});

export default router;
