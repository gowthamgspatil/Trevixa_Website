// Common types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  code?: string;
  statusCode?: number;
  timestamp?: string;
}

// Auth types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'admin';
  isVerified: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Waitlist types
export interface WaitlistEntry {
  id: string;
  email: string;
  position: number;
  status: 'pending' | 'approved' | 'rejected';
  joinedAt: string;
}

export interface WaitlistResponse {
  id: string;
  email: string;
  position?: number;
  joinedAt: string;
  alreadyExists?: boolean;
}

// Contact types
export interface ContactSubmission {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ContactResponse {
  id: string;
  submittedAt: string;
}

// Stats types
export interface PlatformStats {
  waitlistCount: number;
  totalWaitlist: number;
  launchDate: string;
  features: {
    taskManagement: boolean;
    goalTracking: boolean;
    aiAssistant: boolean;
    analytics: boolean;
    scheduling?: boolean;
    digitalTwin?: boolean;
  };
  sourceBreakdown?: Record<string, number>;
  weeklyTrend?: Array<{ _id: string; count: number }>;
}

// Dashboard types
export interface Goal {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  status: 'active' | 'completed' | 'archived';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  progress: number;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  goalId: string;
  title: string;
  completed: boolean;
  dueDate?: string;
  createdAt: string;
}

// Error types
export class APIError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}
