import { Router, Request, Response } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { Waitlist } from '../models/Waitlist.model.js';
import { Contact } from '../models/Contact.model.js';
import { User } from '../models/User.model.js';

const router = Router();

// All dashboard routes require authentication
router.use(authenticate);

// GET /api/dashboard - Get dashboard overview
router.get('/', async (req: Request, res: Response) => {
  try {
    const user = req.user!;

    // Get user-specific data
    const dashboardData = {
      user: {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        memberSince: user.createdAt,
        lastLogin: user.lastLogin
      },
      stats: {
        tasksCompleted: 24,
        goalsProgress: 78,
        focusHours: 4.5,
        productivityScore: 92
      },
      recentActivity: [
        { id: 1, action: 'Completed task', description: 'Review Q4 reports', time: '2 hours ago' },
        { id: 2, action: 'Updated goal', description: 'Increase productivity by 20%', time: '5 hours ago' },
        { id: 3, action: 'AI suggestion applied', description: 'Optimized morning routine', time: '1 day ago' },
      ],
      upcomingTasks: [
        { id: 1, title: 'Team meeting', dueDate: '2026-01-15', priority: 'high' },
        { id: 2, title: 'Project deadline', dueDate: '2026-01-20', priority: 'high' },
        { id: 3, title: 'Review feedback', dueDate: '2026-01-22', priority: 'medium' },
      ]
    };

    res.json({
      success: true,
      data: dashboardData
    });

  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load dashboard data.'
    });
  }
});

// GET /api/dashboard/stats - Get detailed stats
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const stats = {
      daily: {
        tasksCompleted: 8,
        focusMinutes: 240,
        meetings: 2
      },
      weekly: {
        tasksCompleted: 45,
        focusMinutes: 1680,
        goalsAchieved: 3
      },
      monthly: {
        tasksCompleted: 180,
        focusMinutes: 7200,
        productivityTrend: '+12%'
      }
    };

    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load stats.'
    });
  }
});

// Admin only routes
// GET /api/dashboard/admin/users - Get all users (admin only)
router.get('/admin/users', authorize('admin'), async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments();

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Admin users error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load users.'
    });
  }
});

// GET /api/dashboard/admin/stats - Get admin stats (admin only)
router.get('/admin/stats', authorize('admin'), async (req: Request, res: Response) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalWaitlist = await Waitlist.countDocuments();
    const totalContacts = await Contact.countDocuments();
    const newUsersToday = await User.countDocuments({
      createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
    });

    res.json({
      success: true,
      data: {
        totalUsers,
        totalWaitlist,
        totalContacts,
        newUsersToday,
        growth: '+15%'
      }
    });

  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load admin stats.'
    });
  }
});

// GET /api/dashboard/admin/waitlist - Get waitlist entries (admin only)
router.get('/admin/waitlist', authorize('admin'), async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const entries = await Waitlist.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Waitlist.countDocuments();

    res.json({
      success: true,
      data: {
        entries,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Admin waitlist error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load waitlist.'
    });
  }
});

// GET /api/dashboard/admin/contacts - Get contact submissions (admin only)
router.get('/admin/contacts', authorize('admin'), async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Contact.countDocuments();

    res.json({
      success: true,
      data: {
        contacts,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });

  } catch (error) {
    console.error('Admin contacts error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to load contacts.'
    });
  }
});

export default router;
