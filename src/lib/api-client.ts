/**
 * Advanced API Client with Error Handling, Retries, and Type Safety
 * Production-ready HTTP client for all API interactions
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;
const REQUEST_TIMEOUT = 30000; // 30 seconds

// ============ Types & Interfaces ============

interface ApiErrorResponse {
  success: false;
  error: string;
  statusCode?: number;
  details?: Record<string, any>;
}

interface ApiSuccessResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface ApiRequestConfig extends Omit<RequestInit, 'body'> {
  timeout?: number;
  retries?: number;
  body?: Record<string, any> | string;
}

export interface ApiError extends Error {
  statusCode?: number;
  details?: Record<string, any>;
}

// ============ Helper Functions ============

function createApiError(message: string, statusCode?: number, details?: Record<string, any>): ApiError {
  const error = new Error(message) as ApiError;
  error.statusCode = statusCode;
  error.details = details;
  return error;
}

function getAuthToken(): string {
  return localStorage.getItem('authToken') || '';
}

function setAuthToken(token: string): void {
  localStorage.setItem('authToken', token);
}

function clearAuthToken(): void {
  localStorage.removeItem('authToken');
}

// ============ Request Execution with Retries ============

async function executeRequest(
  url: string,
  config: RequestInit,
  retries = MAX_RETRIES
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.timeout || REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, {
      ...config,
      signal: controller.signal,
    });

    clearTimeout(timeout);

    // Don't retry on client errors (4xx)
    if (response.status >= 400 && response.status < 500) {
      return response;
    }

    // Retry on server errors (5xx) and network issues
    if (!response.ok && retries > 0) {
      const delay = RETRY_DELAY * (MAX_RETRIES - retries + 1);
      await new Promise(r => setTimeout(r, delay));
      return executeRequest(url, config, retries - 1);
    }

    return response;
  } catch (error) {
    clearTimeout(timeout);

    // Retry on network errors
    if (retries > 0 && !(error instanceof Error && error.message === 'The user aborted a request')) {
      const delay = RETRY_DELAY * (MAX_RETRIES - retries + 1);
      await new Promise(r => setTimeout(r, delay));
      return executeRequest(url, config, retries - 1);
    }

    throw error;
  }
}

// ============ Main API Client ============

export const apiClient = {
  /**
   * Generic fetch method for all HTTP requests
   */
  async request<T = any>(
    endpoint: string,
    config: ApiRequestConfig = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      
      const requestConfig: RequestInit = {
        method: config.method || 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`,
          ...config.headers,
        },
        ...config,
      };

      // Handle body
      if (config.body) {
        requestConfig.body = typeof config.body === 'string' 
          ? config.body 
          : JSON.stringify(config.body);
      }

      const response = await executeRequest(url, requestConfig, config.retries ?? MAX_RETRIES);
      
      // Parse response
      let responseData: any;
      try {
        responseData = await response.json();
      } catch {
        responseData = null;
      }

      // Handle error responses
      if (!response.ok) {
        const error = {
          success: false as const,
          error: responseData?.message || responseData?.error || `HTTP ${response.status}`,
          statusCode: response.status,
          details: responseData?.details,
        };

        // Handle 401 - Clear auth token
        if (response.status === 401) {
          clearAuthToken();
          window.location.href = '/login';
        }

        console.error(`[API Error] ${config.method || 'GET'} ${endpoint}:`, error);
        return error;
      }

      // Handle 401 token refresh if needed
      if (response.status === 401 && responseData?.code === 'TOKEN_EXPIRED') {
        clearAuthToken();
        window.location.href = '/login';
        return { success: false, error: 'Session expired. Please login again.' };
      }

      console.debug(`[API Success] ${config.method || 'GET'} ${endpoint}`);
      
      return {
        success: true,
        data: responseData?.data || responseData,
        message: responseData?.message,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error occurred';
      console.error(`[API Error] ${endpoint}:`, error);

      return {
        success: false,
        error: message.includes('aborted') 
          ? 'Request timeout. Please try again.' 
          : message,
      };
    }
  },

  /**
   * GET request
   */
  get<T = any>(endpoint: string, config?: ApiRequestConfig) {
    return this.request<T>(endpoint, { ...config, method: 'GET' });
  },

  /**
   * POST request
   */
  post<T = any>(endpoint: string, body?: Record<string, any>, config?: ApiRequestConfig) {
    return this.request<T>(endpoint, { ...config, method: 'POST', body });
  },

  /**
   * PUT request
   */
  put<T = any>(endpoint: string, body?: Record<string, any>, config?: ApiRequestConfig) {
    return this.request<T>(endpoint, { ...config, method: 'PUT', body });
  },

  /**
   * PATCH request
   */
  patch<T = any>(endpoint: string, body?: Record<string, any>, config?: ApiRequestConfig) {
    return this.request<T>(endpoint, { ...config, method: 'PATCH', body });
  },

  /**
   * DELETE request
   */
  delete<T = any>(endpoint: string, config?: ApiRequestConfig) {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' });
  },

  // ============ Auth Methods ============

  setToken(token: string) {
    setAuthToken(token);
  },

  getToken() {
    return getAuthToken();
  },

  clearToken() {
    clearAuthToken();
  },

  isAuthenticated() {
    return !!getAuthToken();
  },
};

export default apiClient;
