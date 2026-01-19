import nodemailer from 'nodemailer';
import crypto from 'crypto';

// Initialize email transporter with Gmail SMTP
let transporter: any = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || '',
        pass: process.env.EMAIL_PASSWORD || ''
      },
      connectionTimeout: 5000,
      socketTimeout: 5000
    });
  }
  return transporter;
}

// Generate email verification token
export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Send verification email
export async function sendVerificationEmail(
  email: string,
  firstName: string,
  verificationToken: string,
  frontendURL: string = 'http://localhost:8080'
): Promise<void> {
  const verificationLink = `${frontendURL}/verify-email?token=${verificationToken}&email=${encodeURIComponent(email)}`;

  const mailOptions = {
    from: `"Trevixa" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Welcome to Trevixa! Verify Your Email',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background: #f9fafb;
              border-radius: 8px;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #3b82f6;
              padding-bottom: 20px;
            }
            .header h1 {
              color: #3b82f6;
              margin: 0;
              font-size: 28px;
            }
            .content {
              background: white;
              padding: 30px;
              border-radius: 8px;
              margin-bottom: 20px;
            }
            .button {
              display: inline-block;
              background: #3b82f6;
              color: white;
              padding: 12px 30px;
              border-radius: 6px;
              text-decoration: none;
              font-weight: 600;
              margin: 20px 0;
            }
            .button:hover {
              background: #2563eb;
            }
            .footer {
              text-align: center;
              font-size: 12px;
              color: #666;
              margin-top: 20px;
            }
            .warning {
              background: #fff3cd;
              border-left: 4px solid #ffc107;
              padding: 12px;
              margin: 20px 0;
              border-radius: 4px;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚀 Trevixa</h1>
            </div>
            
            <div class="content">
              <h2>Welcome, ${firstName}!</h2>
              
              <p>Thank you for signing up for Trevixa. We're excited to have you on board!</p>
              
              <p>To complete your registration and unlock all features, please verify your email address by clicking the button below:</p>
              
              <center>
                <a href="${verificationLink}" class="button">Verify Email Address</a>
              </center>
              
              <p style="font-size: 13px; color: #666;">
                Or copy and paste this link in your browser:<br>
                <code style="background: #f0f0f0; padding: 4px 8px; border-radius: 4px; word-break: break-all;">
                  ${verificationLink}
                </code>
              </p>
              
              <div class="warning">
                <strong>⏰ Note:</strong> This verification link will expire in 24 hours. If you didn't create this account, please ignore this email.
              </div>
              
              <p>If you have any questions, don't hesitate to contact us!</p>
              
              <p>Best regards,<br><strong>The Trevixa Team</strong></p>
            </div>
            
            <div class="footer">
              <p>© ${new Date().getFullYear()} Trevixa. All rights reserved.</p>
              <p>This is an automated message, please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `
Welcome, ${firstName}!

Thank you for signing up for Trevixa. Please verify your email by visiting this link:

${verificationLink}

This link will expire in 24 hours.

Best regards,
The Trevixa Team
    `
  };

  try {
    const transporter = getTransporter();
    await transporter.sendMail(mailOptions);
    console.log(`✉️ Verification email sent to ${email}`);
  } catch (error) {
    console.error(`❌ Failed to send verification email to ${email}:`, error);
    // Don't throw - email failures shouldn't break signup
  }
}

// Send password reset email
export async function sendPasswordResetEmail(
  email: string,
  firstName: string,
  resetToken: string,
  frontendURL: string = 'http://localhost:8080'
): Promise<void> {
  const resetLink = `${frontendURL}/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`;

  const mailOptions = {
    from: `"Trevixa" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Reset Your Trevixa Password',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background: #f9fafb;
              border-radius: 8px;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #3b82f6;
              padding-bottom: 20px;
            }
            .header h1 {
              color: #3b82f6;
              margin: 0;
              font-size: 28px;
            }
            .content {
              background: white;
              padding: 30px;
              border-radius: 8px;
              margin-bottom: 20px;
            }
            .button {
              display: inline-block;
              background: #3b82f6;
              color: white;
              padding: 12px 30px;
              border-radius: 6px;
              text-decoration: none;
              font-weight: 600;
              margin: 20px 0;
            }
            .button:hover {
              background: #2563eb;
            }
            .footer {
              text-align: center;
              font-size: 12px;
              color: #666;
              margin-top: 20px;
            }
            .warning {
              background: #f8d7da;
              border-left: 4px solid #dc3545;
              padding: 12px;
              margin: 20px 0;
              border-radius: 4px;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🚀 Trevixa</h1>
            </div>
            
            <div class="content">
              <h2>Password Reset Request</h2>
              
              <p>Hi ${firstName},</p>
              
              <p>We received a request to reset the password for your Trevixa account. Click the button below to create a new password:</p>
              
              <center>
                <a href="${resetLink}" class="button">Reset Password</a>
              </center>
              
              <p style="font-size: 13px; color: #666;">
                Or copy and paste this link:<br>
                <code style="background: #f0f0f0; padding: 4px 8px; border-radius: 4px; word-break: break-all;">
                  ${resetLink}
                </code>
              </p>
              
              <div class="warning">
                <strong>⚠️ Security:</strong> This link will expire in 1 hour. If you didn't request this, please ignore this email.
              </div>
              
              <p>For security reasons, we never send passwords by email.</p>
              
              <p>Best regards,<br><strong>The Trevixa Team</strong></p>
            </div>
            
            <div class="footer">
              <p>© ${new Date().getFullYear()} Trevixa. All rights reserved.</p>
              <p>This is an automated message, please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `
Hi ${firstName},

We received a request to reset your password. Click this link to create a new password:

${resetLink}

This link will expire in 1 hour.

Best regards,
The Trevixa Team
    `
  };

  try {
    const transporter = getTransporter();
    await transporter.sendMail(mailOptions);
    console.log(`✉️ Password reset email sent to ${email}`);
  } catch (error) {
    console.error(`❌ Failed to send password reset email to ${email}:`, error);
    // Don't throw - email failures shouldn't break password reset
  }
}

// Send generic email notification
export async function sendEmailNotification(
  to: string,
  subject: string,
  message: string
): Promise<void> {
  const mailOptions = {
    from: `"Trevixa" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
              line-height: 1.6;
              color: #333;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background: #f9fafb;
              border-radius: 8px;
            }
            .content {
              background: white;
              padding: 30px;
              border-radius: 8px;
            }
            .footer {
              text-align: center;
              font-size: 12px;
              color: #666;
              margin-top: 20px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="content">
              <pre style="white-space: pre-wrap; word-wrap: break-word;">${message}</pre>
            </div>
            <div class="footer">
              <p>&copy; ${new Date().getFullYear()} Trevixa. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `
  };

  try {
    const transporter = getTransporter();
    await transporter.sendMail(mailOptions);
    console.log('✅ Notification email sent to:', to);
  } catch (error) {
    console.error('❌ Failed to send notification email:', error);
    throw error;
  }
}

// Verify Gmail SMTP connection
export async function verifyEmailConfig(): Promise<boolean> {
  try {
    const transporter = getTransporter();
    await transporter.verify();
    console.log('✅ Gmail SMTP connection verified');
    return true;
  } catch (error) {
    console.error('❌ Gmail SMTP connection failed:', error);
    return false;
  }
}
