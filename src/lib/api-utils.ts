// API error handler utilities
export class APIError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

// API Response type
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  statusCode?: number;
  timestamp?: string;
}

// Request wrapper with auth token support
async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const token = localStorage.getItem('accessToken');
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(endpoint, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      // Handle token expiry
      if (response.status === 401 && data.code === 'TOKEN_EXPIRED') {
        // Trigger token refresh
        window.dispatchEvent(new CustomEvent('tokenExpired'));
      }

      return {
        success: false,
        error: data.error || data.message || `HTTP ${response.status}`,
        statusCode: response.status,
        timestamp: new Date().toISOString(),
      };
    }

    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Network error';
    console.error('API Error:', message);
    return {
      success: false,
      error: message,
      statusCode: 0,
      timestamp: new Date().toISOString(),
    };
  }
}

// Logger utility
export const logger = {
  info: (message: string, data?: any) => {
    if (import.meta.env.DEV) {
      console.log(`[INFO] ${message}`, data);
    }
  },
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${message}`, error);
  },
  warn: (message: string, data?: any) => {
    console.warn(`[WARN] ${message}`, data);
  },
};

export default fetchWithAuth;
