import { Router, Request, Response } from 'express';
import { productQueries } from '../models/Product.model.js';
import { successResponse, errorResponse } from '../utils/response.js';

const router = Router();

// Get all products
router.get('/', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const offset = (page - 1) * limit;
    const category = req.query.category as string | undefined;

    let products;
    if (category) {
      products = await productQueries.findByCategory(category, limit, offset);
    } else {
      products = await productQueries.findAll(limit, offset);
    }

    const total = await productQueries.count();

    return successResponse(res, {
      products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    return errorResponse(res, 'Failed to get products', 500);
  }
});

// Get single product
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const product = await productQueries.findBySlug(req.params.slug);
    if (!product) {
      return errorResponse(res, 'Product not found', 404);
    }
    return successResponse(res, { product });
  } catch (error) {
    console.error('Get product error:', error);
    return errorResponse(res, 'Failed to get product', 500);
  }
});

export default router;
