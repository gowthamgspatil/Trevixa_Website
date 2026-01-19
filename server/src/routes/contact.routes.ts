import { Router, Request, Response } from 'express';
import { contactQueries } from '../models/Contact.model.js';
import { sendEmailNotification } from '../utils/email.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

interface AuthRequest extends Request {
  user?: any;
}

// Submit contact form
router.post('/', async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, phone, company, subject, message, type } = req.body;

    // Validation
    if (!firstName || !lastName || !email || !subject || !message) {
      return errorResponse(res, 'Missing required fields', 400);
    }

    const submission = await contactQueries.create({
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      company,
      subject,
      message,
      type: type || 'general'
    });

    // Send notification email
    try {
      await sendEmailNotification(
        process.env.ADMIN_EMAIL || 'admin@example.com',
        `New Contact: ${firstName} ${lastName}`,
        `From: ${email}\nSubject: ${subject}\nType: ${type}\n\n${message}`
      );
    } catch (emailError) {
      console.error('Failed to send notification:', emailError);
    }

    return successResponse(res, {
      message: 'Contact submission received. We will get back to you soon.',
      submissionId: submission.id
    }, 201);
  } catch (error) {
    console.error('Contact submission error:', error);
    return errorResponse(res, 'Failed to submit contact form', 500);
  }
});

// Get contact submissions (admin only)
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = (page - 1) * limit;
    const status = req.query.status as string | undefined;

    const submissions = await contactQueries.findAll(limit, offset, status);
    const total = await contactQueries.count(status);

    return successResponse(res, {
      submissions,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get submissions error:', error);
    return errorResponse(res, 'Failed to get submissions', 500);
  }
});

// Get single submission (admin only)
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    const submission = await contactQueries.findById(req.params.id);
    if (!submission) {
      return errorResponse(res, 'Submission not found', 404);
    }

    return successResponse(res, { submission });
  } catch (error) {
    console.error('Get submission error:', error);
    return errorResponse(res, 'Failed to get submission', 500);
  }
});

// Update submission status (admin only)
router.patch('/:id/status', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    const { status, assignedTo } = req.body;
    if (!status) {
      return errorResponse(res, 'Status required', 400);
    }

    const submission = await contactQueries.updateStatus(req.params.id, status, assignedTo);
    if (!submission) {
      return errorResponse(res, 'Submission not found', 404);
    }

    return successResponse(res, { submission });
  } catch (error) {
    console.error('Update status error:', error);
    return errorResponse(res, 'Failed to update status', 500);
  }
});

// Delete submission (admin only)
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== 'admin') {
      return errorResponse(res, 'Unauthorized', 403);
    }

    await contactQueries.delete(req.params.id);
    return successResponse(res, { message: 'Submission deleted' });
  } catch (error) {
    console.error('Delete submission error:', error);
    return errorResponse(res, 'Failed to delete submission', 500);
  }
});

export default router;
