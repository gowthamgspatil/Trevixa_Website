import { Router, Request, Response } from 'express';
import { userQueries } from '../models/User.model.js';
import { productQueries } from '../models/Product.model.js';
import { contactQueries } from '../models/Contact.model.js';
import { waitlistQueries } from '../models/Waitlist.model.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

interface AuthRequest extends Request {
  user?: any;
}

// Admin middleware
const adminMiddleware = (req: AuthRequest, res: Response, next: () => void) => {
  if (req.user.role !== 'admin') {
    return errorResponse(res, 'Unauthorized - Admin access required', 403);
  }
  next();
};

// Apply auth and admin middleware to all routes
router.use(authMiddleware);
router.use(adminMiddleware);

// ============ USERS ============
router.get('/users', async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = (page - 1) * limit;
    const role = req.query.role as string | undefined;

    const users = await userQueries.list(limit, offset, role);
    const total = await userQueries.count();

    return successResponse(res, {
      users,
      pagination: { total, page, limit, totalPages: Math.ceil(total / limit) }
    });
  } catch (error) {
    console.error('Get users error:', error);
    return errorResponse(res, 'Failed to get users', 500);
  }
});

router.get('/users/:id', async (req: AuthRequest, res: Response) => {
  try {
    const user = await userQueries.findById(req.params.id);
    if (!user) return errorResponse(res, 'User not found', 404);
    return successResponse(res, { user });
  } catch (error) {
    console.error('Get user error:', error);
    return errorResponse(res, 'Failed to get user', 500);
  }
});

router.patch('/users/:id', async (req: AuthRequest, res: Response) => {
  try {
    const user = await userQueries.update(req.params.id, req.body);
    if (!user) return errorResponse(res, 'User not found', 404);
    return successResponse(res, { user });
  } catch (error) {
    console.error('Update user error:', error);
    return errorResponse(res, 'Failed to update user', 500);
  }
});

router.delete('/users/:id', async (req: AuthRequest, res: Response) => {
  try {
    await userQueries.delete(req.params.id);
    return successResponse(res, { message: 'User deleted' });
  } catch (error) {
    console.error('Delete user error:', error);
    return errorResponse(res, 'Failed to delete user', 500);
  }
});

// ============ PRODUCTS ============
router.post('/products', async (req: AuthRequest, res: Response) => {
  try {
    const product = await productQueries.create(req.body);
    return successResponse(res, { product }, 201);
  } catch (error) {
    console.error('Create product error:', error);
    return errorResponse(res, 'Failed to create product', 500);
  }
});

router.get('/products', async (req: AuthRequest, res: Response) => {
  try {
    const products = await productQueries.findAll(100, 0);
    return successResponse(res, { products });
  } catch (error) {
    console.error('Get products error:', error);
    return errorResponse(res, 'Failed to get products', 500);
  }
});

router.patch('/products/:id', async (req: AuthRequest, res: Response) => {
  try {
    const product = await productQueries.update(req.params.id, req.body);
    if (!product) return errorResponse(res, 'Product not found', 404);
    return successResponse(res, { product });
  } catch (error) {
    console.error('Update product error:', error);
    return errorResponse(res, 'Failed to update product', 500);
  }
});

router.delete('/products/:id', async (req: AuthRequest, res: Response) => {
  try {
    await productQueries.delete(req.params.id);
    return successResponse(res, { message: 'Product deleted' });
  } catch (error) {
    console.error('Delete product error:', error);
    return errorResponse(res, 'Failed to delete product', 500);
  }
});

// ============ CONTACT SUBMISSIONS ============
router.get('/contacts', async (req: AuthRequest, res: Response) => {
  try {
    const status = req.query.status as string | undefined;
    const limit = parseInt(req.query.limit as string) || 50;
    const offset = parseInt(req.query.offset as string) || 0;

    const submissions = await contactQueries.findAll(limit, offset, status);
    const total = await contactQueries.count(status);

    return successResponse(res, {
      submissions,
      pagination: { total, limit, offset }
    });
  } catch (error) {
    console.error('Get contacts error:', error);
    return errorResponse(res, 'Failed to get contacts', 500);
  }
});

// ============ WAITLIST ============
router.get('/waitlist', async (req: AuthRequest, res: Response) => {
  try {
    const status = req.query.status as string || 'active';
    const limit = parseInt(req.query.limit as string) || 100;
    const offset = parseInt(req.query.offset as string) || 0;

    const entries = await waitlistQueries.findAll(limit, offset, status);
    const total = await waitlistQueries.count(status);

    return successResponse(res, {
      entries,
      pagination: { total, limit, offset }
    });
  } catch (error) {
    console.error('Get waitlist error:', error);
    return errorResponse(res, 'Failed to get waitlist', 500);
  }
});

// ============ ANALYTICS ============
router.get('/analytics/dashboard', async (req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await userQueries.count();
    const stats = {
      totalUsers,
      totalContacts: await contactQueries.count(),
      waitlistCount: await waitlistQueries.count()
    };

    return successResponse(res, { stats });
  } catch (error) {
    console.error('Analytics error:', error);
    return errorResponse(res, 'Failed to get analytics', 500);
  }
});

export default router;
