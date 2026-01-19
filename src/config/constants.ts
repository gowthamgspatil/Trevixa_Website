/**
 * Application Configuration & Constants
 * Centralized configuration for the entire application
 */

// ============ API Configuration ============
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  TIMEOUT: parseInt(import.meta.env.VITE_API_TIMEOUT || '30000'),
  MAX_RETRIES: parseInt(import.meta.env.VITE_API_MAX_RETRIES || '3'),
  RETRY_DELAY: 1000, // ms
} as const;

// ============ Authentication ============
export const AUTH_CONFIG = {
  TOKEN_KEY: 'authToken',
  REFRESH_TOKEN_KEY: 'refreshToken',
  USER_KEY: 'user',
  SESSION_TIMEOUT: parseInt(import.meta.env.VITE_SESSION_TIMEOUT || '1800000'), // 30 minutes
} as const;

// ============ Feature Flags ============
export const FEATURE_FLAGS = {
  ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
  SENTRY: import.meta.env.VITE_ENABLE_SENTRY === 'true',
  HOTJAR: import.meta.env.VITE_ENABLE_HOTJAR === 'true',
  CRISP: import.meta.env.VITE_ENABLE_CRISP === 'true',
} as const;

// ============ External Services ============
export const EXTERNAL_SERVICES = {
  GOOGLE_ANALYTICS_ID: import.meta.env.VITE_GOOGLE_ANALYTICS_ID || '',
  SENTRY_DSN: import.meta.env.VITE_SENTRY_DSN || '',
  STRIPE_PUBLIC_KEY: import.meta.env.VITE_STRIPE_PUBLIC_KEY || '',
  GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
  LINKEDIN_CLIENT_ID: import.meta.env.VITE_LINKEDIN_CLIENT_ID || '',
} as const;

// ============ UI Configuration ============
export const UI_CONFIG = {
  TOAST_DURATION: 5000, // ms
  ANIMATION_DURATION: 300, // ms
  DEBOUNCE_DELAY: 300, // ms
} as const;

// ============ Validation Rules ============
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL_PATTERN: /^https?:\/\/.+/,
  PHONE_PATTERN: /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/,
} as const;

// ============ Contact Information ============
export const CONTACT_INFO = {
  SUPPORT_EMAIL: import.meta.env.VITE_SUPPORT_EMAIL || 'support@trevixa.ai',
  SUPPORT_PHONE: import.meta.env.VITE_SUPPORT_PHONE || '+1-800-TREVIXA',
  SALES_EMAIL: 'sales@trevixa.ai',
} as const;

// ============ Pricing Tiers ============
export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    description: 'Perfect for individuals',
    features: [
      'AI Task Management',
      'Basic Analytics',
      'Email Support',
      'Up to 100 tasks/month',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 99,
    description: 'For growing teams',
    features: [
      'Everything in Starter',
      'Advanced Analytics',
      'Priority Support',
      'Team Collaboration',
      'Custom Integrations',
      'Unlimited tasks',
    ],
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    description: 'Custom solutions',
    features: [
      'Everything in Professional',
      'Dedicated Account Manager',
      'Custom Development',
      'SLA Guarantee',
      'Advanced Security',
      'On-premise option',
    ],
  },
] as const;

// ============ Routes ============
export const ROUTES = {
  // Public
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  FORGOT_PASSWORD: '/forgot-password',
  VERIFY_EMAIL: '/verify-email',
  PRICING: '/pricing',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  SECURITY: '/security',
  ABOUT: '/about',
  CONTACT: '/contact',
  
  // Protected
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  
  // Error
  NOT_FOUND: '/404',
  UNAUTHORIZED: '/401',
} as const;

// ============ Error Messages ============
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  TIMEOUT: 'Request timeout. Please try again.',
  UNAUTHORIZED: 'You are not authorized to access this resource.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  FORM_VALIDATION: 'Please fix the errors below and try again.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
} as const;

// ============ Success Messages ============
export const SUCCESS_MESSAGES = {
  SIGNUP_SUCCESS: 'Account created successfully! Check your email to verify your account.',
  LOGIN_SUCCESS: 'Logged in successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_RESET: 'Password reset link sent to your email.',
} as const;

// ============ Endpoints ============
export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  VERIFY_EMAIL: '/auth/verify-email',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  
  // User
  GET_PROFILE: '/auth/profile',
  UPDATE_PROFILE: '/auth/profile',
  
  // Waitlist
  JOIN_WAITLIST: '/contact/waitlist',
  
  // Contact
  SEND_MESSAGE: '/contact',
  
  // Health
  HEALTH: '/health',
} as const;

// ============ Development ============
export const DEV_CONFIG = {
  DEBUG: import.meta.env.DEV && (import.meta.env.VITE_DEBUG === 'true'),
  LOG_API: import.meta.env.DEV,
  MOCK_DELAYS: import.meta.env.DEV, // Add artificial delays to simulate network
} as const;

export default {
  API_CONFIG,
  AUTH_CONFIG,
  FEATURE_FLAGS,
  EXTERNAL_SERVICES,
  UI_CONFIG,
  VALIDATION,
  CONTACT_INFO,
  PRICING_TIERS,
  ROUTES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  ENDPOINTS,
  DEV_CONFIG,
} as const;
