// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic fetch wrapper with error handling
async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data.error || `HTTP error! status: ${response.status}`,
      };
    }

    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error. Please try again.',
    };
  }
}

// Waitlist API
export interface WaitlistResponse {
  success: boolean;
  message: string;
  alreadyExists?: boolean;
  data?: {
    id: string;
    email: string;
    position: number;
    joinedAt: string;
  };
}

export async function joinWaitlist(email: string, source?: string): Promise<WaitlistResponse> {
  const result = await fetchAPI<WaitlistResponse>('/waitlist', {
    method: 'POST',
    body: JSON.stringify({ email, source }),
  });

  if (!result.success) {
    return {
      success: false,
      message: result.error || 'Failed to join waitlist',
    };
  }

  return result.data as WaitlistResponse;
}

export async function checkWaitlistStatus(email: string): Promise<{
  success: boolean;
  isOnWaitlist: boolean;
  position?: number;
  joinedAt?: string;
  error?: string;
}> {
  const result = await fetchAPI<{
    success: boolean;
    isOnWaitlist: boolean;
    position?: number;
    joinedAt?: string;
  }>(`/waitlist/check/${encodeURIComponent(email)}`);

  if (!result.success) {
    return {
      success: false,
      isOnWaitlist: false,
      error: result.error,
    };
  }

  return result.data!;
}

// Contact API
export interface ContactResponse {
  success: boolean;
  message: string;
  data?: {
    id: string;
    submittedAt: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  subject?: string;
}

export async function submitContactForm(formData: ContactFormData): Promise<ContactResponse> {
  const result = await fetchAPI<ContactResponse>('/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });

  if (!result.success) {
    return {
      success: false,
      message: result.error || 'Failed to submit message',
    };
  }

  return result.data as ContactResponse;
}

// Stats API
export interface StatsResponse {
  success: boolean;
  data?: {
    waitlistCount: number;
    launchDate: string;
    features: {
      taskManagement: boolean;
      goalTracking: boolean;
      aiAssistant: boolean;
      analytics: boolean;
    };
  };
  error?: string;
}

export async function getStats(): Promise<StatsResponse> {
  const result = await fetchAPI<StatsResponse>('/stats');

  if (!result.success) {
    return {
      success: false,
      error: result.error,
    };
  }

  return result.data as StatsResponse;
}

// Health check
export async function checkAPIHealth(): Promise<{
  status: 'ok' | 'error';
  message: string;
  timestamp?: string;
}> {
  const result = await fetchAPI<{
    status: string;
    message: string;
    timestamp: string;
  }>('/health');

  if (!result.success) {
    return {
      status: 'error',
      message: result.error || 'API is not responding',
    };
  }

  return {
    status: 'ok',
    message: result.data!.message,
    timestamp: result.data!.timestamp,
  };
}
