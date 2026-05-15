import { API_ENDPOINTS, APP_CONFIG } from '../constants';
import type {
  LoginRequest,
  LoginResponse,
  OTPVerifyRequest,
  OTPVerifyResponse,
  SwitchLanguageRequest,
  SwitchLanguageResponse,
} from '../types';

class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public type: 'network' | 'server' | 'validation' = 'server'
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const handleResponse = async <T>(response: Response): Promise<T> => {
  const text = await response.text();
  try {
    return JSON.parse(text) as T;
  } catch {
    // If response is not JSON, wrap it
    return { status: false, message: `Server error: ${response.status}` } as T;
  }
};

const fetchWithTimeout = async (
  url: string,
  options: RequestInit,
  timeout = 15000
): Promise<Response> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (error: unknown) {
    clearTimeout(id);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timed out. Please try again.', undefined, 'network');
    }
    throw new ApiError(
      'No internet connection. Please check your network.',
      undefined,
      'network'
    );
  }
};

export const loginApi = async (mobile: string): Promise<LoginResponse> => {
  const body: LoginRequest = {
    mobile,
    user_type: APP_CONFIG.USER_TYPE,
    app_version: APP_CONFIG.APP_VERSION,
    app_type: APP_CONFIG.APP_TYPE,
  };

  const response = await fetchWithTimeout(API_ENDPOINTS.LOGIN, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  return handleResponse<LoginResponse>(response);
};

export const verifyOtpApi = async (
  mobile: string,
  otp: string
): Promise<OTPVerifyResponse> => {
  const body: OTPVerifyRequest = {
    mobile,
    otp,
    user_type: APP_CONFIG.USER_TYPE,
    app_version: APP_CONFIG.APP_VERSION,
    app_type: APP_CONFIG.APP_TYPE,
  };

  const response = await fetchWithTimeout(API_ENDPOINTS.VERIFY_OTP, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  return handleResponse<OTPVerifyResponse>(response);
};

export const switchLanguageApi = async (
  language: 'english' | 'hindi'
): Promise<SwitchLanguageResponse> => {
  const body: SwitchLanguageRequest = {
    action: 'update_language',
    current_language: language,
  };

  const response = await fetchWithTimeout(API_ENDPOINTS.SWITCH_LANGUAGE, {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams(Object.entries(body).map(([k, v]) => [k, String(v)])).toString(),
});

  return handleResponse<SwitchLanguageResponse>(response);
};

export { ApiError };
