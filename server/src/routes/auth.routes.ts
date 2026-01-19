import express, { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { body, validationResult } from 'express-validator';
import { userQueries } from '../models/User.model.js';
import { sendVerificationEmail, sendPasswordResetEmail } from '../utils/email.js';
import { successResponse, errorResponse } from '../utils/response.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

interface AuthRequest extends Request {
  user?: any;
}

// Register
router.post('/register', async (req: AuthRequest, res: Response) => {
  try {
    const { email, password, firstName, lastName, company } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return errorResponse(res, 'Missing required fields', 400);
    }

    if (password.length < 8) {
      return errorResponse(res, 'Password must be at least 8 characters', 400);
    }

    // Check if user exists
    const existingUser = await userQueries.findByEmail(email);
    if (existingUser) {
      return errorResponse(res, 'Email already registered', 409);
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const user = await userQueries.create({
      email,
      first_name: firstName,
      last_name: lastName,
      company,
      password_hash: passwordHash
    });

    // Generate verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await userQueries.setEmailVerification(email, verificationToken, expiresAt);

    // Send verification email
    await sendVerificationEmail(email, firstName, verificationToken);

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    return successResponse(res, {
      message: 'Registration successful. Please verify your email.',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role
      },
      token
    }, 201);
  } catch (error) {
    console.error('Register error:', error);
    return errorResponse(res, 'Registration failed', 500);
  }
});

// Login
router.post('/login', async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 'Email and password required', 400);
    }

    const user = await userQueries.findByEmail(email);
    if (!user) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    if (user.status === 'suspended') {
      return errorResponse(res, 'Account suspended', 403);
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    return successResponse(res, {
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role,
        emailVerified: user.email_verified
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    return errorResponse(res, 'Login failed', 500);
  }
});

// Verify email
router.post('/verify-email', async (req: AuthRequest, res: Response) => {
  try {
    const { token, email } = req.body;

    if (!token || !email) {
      return errorResponse(res, 'Verification token and email required', 400);
    }

    // Find user by token
    const user = await userQueries.findByEmail(email);
    if (!user || user.email_verification_token !== token) {
      return errorResponse(res, 'Invalid or expired token', 400);
    }

    // Verify email
    await userQueries.verifyEmail(email);

    return successResponse(res, {
      message: 'Email verified successfully'
    });
  } catch (error) {
    console.error('Email verification error:', error);
    return errorResponse(res, 'Verification failed', 500);
  }
});

// Forgot password
router.post('/forgot-password', async (req: AuthRequest, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      return errorResponse(res, 'Email required', 400);
    }

    const user = await userQueries.findByEmail(email);
    if (!user) {
      // Return success to prevent account enumeration
      return successResponse(res, {
        message: 'If this email exists, a reset link will be sent'
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await userQueries.setPasswordResetToken(email, resetToken, expiresAt);

    // Send reset email
    await sendPasswordResetEmail(email, user.first_name, resetToken);

    return successResponse(res, {
      message: 'If this email exists, a reset link will be sent'
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return errorResponse(res, 'Request failed', 500);
  }
});

// Reset password
router.post('/reset-password', async (req: AuthRequest, res: Response) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return errorResponse(res, 'Token and password required', 400);
    }

    if (password.length < 8) {
      return errorResponse(res, 'Password must be at least 8 characters', 400);
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await userQueries.resetPassword(token, passwordHash);

    if (!user) {
      return errorResponse(res, 'Invalid or expired token', 400);
    }

    return successResponse(res, {
      message: 'Password reset successful'
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return errorResponse(res, 'Reset failed', 500);
  }
});

// Get current user
router.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const user = await userQueries.findById(req.user.userId);

    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    return successResponse(res, {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        company: user.company,
        avatarUrl: user.avatar_url,
        role: user.role,
        subscriptionTier: user.subscription_tier,
        emailVerified: user.email_verified
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    return errorResponse(res, 'Failed to get user', 500);
  }
});

// Update profile
router.put('/profile', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { firstName, lastName, company, phone } = req.body;

    const user = await userQueries.update(req.user.userId, {
      first_name: firstName,
      last_name: lastName,
      company,
      phone
    });

    if (!user) {
      return errorResponse(res, 'User not found', 404);
    }

    return successResponse(res, {
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        company: user.company
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return errorResponse(res, 'Failed to update profile', 500);
  }
});

// Helper functions
function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

function generateAccessToken(user: any): string {
  return jwt.sign(
    { id: user._id || user.id, email: user.email, role: user.role || 'user' },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '24h' }
  );
}

function generateRefreshToken(user: any): string {
  return jwt.sign(
    { id: user._id || user.id },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );
}

// POST /api/auth/resend-verification - Resend verification email
router.post('/resend-verification',
  [
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail()
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          error: errors.array()[0].msg
        });
      }

      const { email } = req.body;

      // Since we're using userQueries, we need to fetch from database
      // For PostgreSQL, this would be a query
      // Placeholder implementation:
      const user = null; // Would be: const user = await userQueries.findByEmail(email);

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found.'
        });
      }

      if ((user as any).isVerified) {
        return res.status(400).json({
          success: false,
          error: 'Email is already verified.'
        });
      }

      // Generate new verification token
      const verificationToken = generateVerificationToken();
      // Update user with new token: await userQueries.setEmailVerification(user.id, verificationToken);

      // Send verification email
      try {
        await sendVerificationEmail(email, (user as any).firstName, verificationToken);
      } catch (emailError) {
        console.error('Email send error:', emailError);
      }

      res.json({
        success: true,
        message: 'Verification email resent. Please check your inbox.'
      });

    } catch (error) {
      console.error('Resend verification error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to resend verification email.'
      });
    }
  }
);

// OAuth Handler Helper Function (Placeholder for future OAuth implementation)
async function handleOAuthLogin(provider: string, oauthData: { email: string; firstName?: string; lastName?: string; avatar?: string }) {
  try {
    // Placeholder: Replace with actual PostgreSQL userQueries when ready
    // let user = await userQueries.findByEmail(oauthData.email.toLowerCase());
    
    // if (!user) {
    //   user = await userQueries.create({
    //     email: oauthData.email.toLowerCase(),
    //     firstName: oauthData.firstName || 'User',
    //     lastName: oauthData.lastName || provider.charAt(0).toUpperCase() + provider.slice(1),
    //     password: crypto.randomBytes(32).toString('hex'),
    //     isVerified: true,
    //     oauthProvider: provider
    //   });
    // }

    // For now, return placeholder response
    const user = {
      id: 'oauth-user-id',
      email: oauthData.email,
      firstName: oauthData.firstName || 'User',
      lastName: oauthData.lastName || provider,
      role: 'user'
    };

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    return {
      success: true,
      message: `Login successful via ${provider}!`,
      data: {
        user,
        accessToken,
        refreshToken
      }
    };
  } catch (error) {
    console.error(`OAuth ${provider} error:`, error);
    throw error;
  }
}

// POST /api/auth/google - Google OAuth callback
router.post('/google', async (req: Request, res: Response) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        error: 'Google ID token is required'
      });
    }

    // In production, verify the idToken with Google
    // For development, we'll extract basic info
    // Actual implementation should use google-auth-library
    
    // For now, return error suggesting to configure Google OAuth
    return res.status(501).json({
      success: false,
      error: 'Google OAuth is not configured. Add GOOGLE_CLIENT_ID to server .env file.'
    });
  } catch (error) {
    console.error('Google OAuth error:', error);
    res.status(500).json({
      success: false,
      error: 'Google OAuth login failed'
    });
  }
});

// POST /api/auth/facebook - Facebook OAuth callback
router.post('/facebook', async (req: Request, res: Response) => {
  try {
    const { accessToken } = req.body;

    if (!accessToken) {
      return res.status(400).json({
        success: false,
        error: 'Facebook access token is required'
      });
    }

    // In production, verify the token with Facebook API
    // For now, return error suggesting to configure Facebook OAuth
    
    return res.status(501).json({
      success: false,
      error: 'Facebook OAuth is not configured. Add FACEBOOK_APP_ID to server .env file.'
    });
  } catch (error) {
    console.error('Facebook OAuth error:', error);
    res.status(500).json({
      success: false,
      error: 'Facebook OAuth login failed'
    });
  }
});

// POST /api/auth/github - GitHub OAuth callback
router.post('/github', async (req: Request, res: Response) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        error: 'GitHub code is required'
      });
    }

    // In production, exchange code for token and get user info
    // For now, return error suggesting to configure GitHub OAuth
    
    return res.status(501).json({
      success: false,
      error: 'GitHub OAuth is not configured. Add GITHUB_CLIENT_ID to server .env file.'
    });
  } catch (error) {
    console.error('GitHub OAuth error:', error);
    res.status(500).json({
      success: false,
      error: 'GitHub OAuth login failed'
    });
  }
});

// POST /api/auth/linkedin - LinkedIn OAuth callback
router.post('/linkedin', async (req: Request, res: Response) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        error: 'LinkedIn code is required'
      });
    }

    // In production, exchange code for token and get user info
    // For now, return error suggesting to configure LinkedIn OAuth
    
    return res.status(501).json({
      success: false,
      error: 'LinkedIn OAuth is not configured. Add LINKEDIN_CLIENT_ID to server .env file.'
    });
  } catch (error) {
    console.error('LinkedIn OAuth error:', error);
    res.status(500).json({
      success: false,
      error: 'LinkedIn OAuth login failed'
    });
  }
});

export default router;
