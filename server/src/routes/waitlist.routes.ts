import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { Waitlist } from '../models/Waitlist.model.js';
import { sendSuccess, sendError, asyncHandler, formatValidationErrors, AppError } from '../utils/response.js';

const router = Router();

// Validation middleware
const validateEmail = [
  body('email')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail()
    .isLength({ max: 255 })
    .withMessage('Email cannot exceed 255 characters'),
  body('source')
    .optional()
    .isIn(['website', 'referral', 'social', 'campaign'])
    .withMessage('Invalid source'),
  body('referralCode')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Referral code too long')
];

// POST /api/waitlist - Add email to waitlist
router.post('/', validateEmail, asyncHandler(async (req: Request, res: Response) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = formatValidationErrors(errors.array());
    return sendError(res, 400, Object.values(formattedErrors)[0], 'VALIDATION_ERROR');
  }

  const { email, source, referralCode } = req.body;

  // Check if email already exists
  const existingEntry = await Waitlist.findOne({ email: email.toLowerCase() });
  if (existingEntry) {
    return sendSuccess(res, 200, {
      id: existingEntry._id,
      email: existingEntry.email,
      alreadyExists: true,
      joinedAt: existingEntry.createdAt
    }, 'You\'re already on our waitlist!');
  }

  // Create new waitlist entry
  const newEntry = await Waitlist.create({
    email: email.toLowerCase(),
    source: source || 'website',
    referralCode,
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
    status: 'pending'
  });

  // Get waitlist position
  const position = await Waitlist.countDocuments({
    createdAt: { $lte: newEntry.createdAt }
  });

  sendSuccess(res, 201, {
    id: newEntry._id,
    email: newEntry.email,
    position,
    joinedAt: newEntry.createdAt
  }, 'Welcome to the Trevixa waitlist!');
}));

// GET /api/waitlist/check/:email - Check if email is on waitlist
router.get('/check/:email', asyncHandler(async (req: Request, res: Response) => {
  const email = req.params.email.toLowerCase();
  
  // Validate email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return sendError(res, 400, 'Invalid email format', 'INVALID_EMAIL');
  }

  const entry = await Waitlist.findOne({ email });
  
  if (entry) {
    const position = await Waitlist.countDocuments({
      createdAt: { $lte: entry.createdAt }
    });
    
    return sendSuccess(res, 200, {
      isOnWaitlist: true,
      position,
      joinedAt: entry.createdAt,
      status: entry.status || 'pending'
    });
  }

  sendSuccess(res, 200, {
    isOnWaitlist: false
  });
}));

// GET /api/waitlist - Get waitlist stats (admin only in future)
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const totalCount = await Waitlist.countDocuments();
  const recentCount = await Waitlist.countDocuments({
    createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
  });

  sendSuccess(res, 200, {
    totalCount,
    recentCount,
    timestamp: new Date().toISOString()
  }, 'Waitlist statistics');
}));

export default router;
