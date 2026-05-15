// API Types
export interface LoginRequest {
  mobile: string;
  user_type: 'Driver';
  app_version: string;
  app_type: 'android' | 'ios';
}

export interface LoginResponse {
  status: boolean;
  message: string;
  data?: {
    mobile: string;
    otp?: string;
  };
}

export interface OTPVerifyRequest {
  mobile: string;
  otp: string;
  user_type: 'Driver';
  app_version: string;
  app_type: 'android' | 'ios';
}

export interface OTPVerifyResponse {
  status: boolean;
  message: string;
  data?: {
    token?: string;
    driver_id?: string;
    name?: string;
  };
}

export interface SwitchLanguageRequest {
  action: 'update_language';
  current_language: 'english' | 'hindi';
}

export interface SwitchLanguageResponse {
  status: boolean;
  message: string;
}

// Navigation Types
export type RootStackParamList = {
  Login: undefined;
  OTPVerification: { mobile: string };
  Dashboard: { mobile: string };
};

// Redux Types
export interface AuthState {
  mobile: string | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface LanguageState {
  current: 'english' | 'hindi';
  loading: boolean;
  error: string | null;
}

export interface RootState {
  auth: AuthState;
  language: LanguageState;
}
