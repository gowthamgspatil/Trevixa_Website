import { Router, Request, Response } from 'express';
import { Waitlist } from '../models/Waitlist.model.js';
import { sendSuccess, asyncHandler } from '../utils/response.js';

const router = Router();

// GET /api/stats - Get public stats
router.get('/', asyncHandler(async (req: Request, res: Response) => {
  const totalWaitlist = await Waitlist.countDocuments();
  
  // Round up for marketing purposes
  const displayCount = totalWaitlist > 100 
    ? Math.ceil(totalWaitlist / 100) * 100 
    : totalWaitlist;

  // Get source breakdown
  const sourceBreakdown = await Waitlist.aggregate([
    {
      $group: {
        _id: '$source',
        count: { $sum: 1 }
      }
    }
  ]);

  // Get weekly trend
  const weeklyTrend = await Waitlist.aggregate([
    {
      $group: {
        _id: {
          $dateToString: {
            format: '%Y-%m-%d',
            date: '$createdAt'
          }
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } },
    { $limit: 7 }
  ]);

  sendSuccess(res, 200, {
    waitlistCount: displayCount,
    totalWaitlist,
    launchDate: 'Q2 2026',
    features: {
      taskManagement: true,
      goalTracking: true,
      aiAssistant: true,
      analytics: true,
      scheduling: true,
      digitalTwin: true
    },
    sourceBreakdown: sourceBreakdown.reduce((acc: any, item: any) => {
      acc[item._id || 'unknown'] = item.count;
      return acc;
    }, {}),
    weeklyTrend
  }, 'Platform statistics');
}));

export default router;
