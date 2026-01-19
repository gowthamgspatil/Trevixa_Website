import { Request, Response, NextFunction } from 'express';

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  code?: string;
  statusCode: number;
  timestamp: string;
}

// Custom Error Class
export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

// Success Response
export const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  data: T,
  message?: string
): Response => {
  return res.status(statusCode).json({
    success: true,
    data,
    message,
    code: 'SUCCESS',
    statusCode,
    timestamp: new Date().toISOString(),
  } as ApiResponse<T>);
};

// Error Response
export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  code?: string
): Response => {
  return res.status(statusCode).json({
    success: false,
    error: message,
    code: code || 'ERROR',
    statusCode,
    timestamp: new Date().toISOString(),
  } as ApiResponse);
};

// Async error wrapper for route handlers
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Global error handler middleware
export const errorHandler = (
  error: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('[ERROR]', error);

  if (error instanceof AppError) {
    return sendError(res, error.statusCode, error.message, error.code);
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return sendError(res, 400, 'Invalid JSON payload', 'INVALID_JSON');
  }

  // Mongoose validation error
  if (error.name === 'ValidationError') {
    return sendError(res, 400, error.message, 'VALIDATION_ERROR');
  }

  // Mongoose duplicate key error
  if ('code' in error && error.code === 11000) {
    const field = Object.keys((error as any).keyPattern)[0];
    return sendError(res, 409, `${field} already exists`, 'DUPLICATE_ENTRY');
  }

  return sendError(res, 500, 'Internal server error', 'INTERNAL_ERROR');
};

// Logger utility
export const logger = {
  info: (message: string, data?: any) => {
    console.log(`[${new Date().toISOString()}] [INFO]`, message, data || '');
  },
  error: (message: string, error?: any) => {
    console.error(`[${new Date().toISOString()}] [ERROR]`, message, error || '');
  },
  warn: (message: string, data?: any) => {
    console.warn(`[${new Date().toISOString()}] [WARN]`, message, data || '');
  },
};

// Validation error formatter
export const formatValidationErrors = (errors: any) => {
  const formatted: Record<string, string> = {};
  errors.forEach((error: any) => {
    formatted[error.param] = error.msg;
  });
  return formatted;
};

// Backward compatibility wrappers (reordered parameters)
export const successResponse = <T>(
  res: Response,
  data: T,
  statusCode: number = 200,
  message?: string
): Response => {
  return sendSuccess(res, statusCode, data, message);
};

export const errorResponse = (
  res: Response,
  message: string,
  statusCode: number = 500,
  code?: string
): Response => {
  return sendError(res, statusCode, message, code);
};
