// App-wide constants

export const APP_CONFIG = {
  APP_VERSION: '2.37',
  APP_TYPE: 'android' as const,
  USER_TYPE: 'Driver' as const,
};

export const API_ENDPOINTS = {
  LOGIN: 'https://www.tatd.in/app-api/driver/login/driver-login.php',
  VERIFY_OTP: 'https://www.tatd.in/app-api/driver/login/verify-otp-login.php',
  SWITCH_LANGUAGE:
    'https://www.tatd.in/app-api/driver/trusted-driver/switch-language-api.php',
};

export const COLORS = {
  primary: '#0A2463',
  primaryLight: '#1E3A8A',
  primaryDark: '#061440',
  accent: '#F4A261',
  accentLight: '#F7B87A',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  white: '#FFFFFF',
  offWhite: '#F8FAFC',
  lightGray: '#E2E8F0',
  mediumGray: '#94A3B8',
  darkGray: '#475569',
  text: '#1E293B',
  textLight: '#64748B',
  background: '#F0F4FF',
  cardBg: '#FFFFFF',
  overlay: 'rgba(10, 36, 99, 0.85)',
  shadow: 'rgba(10, 36, 99, 0.15)',
};

export const FONTS = {
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 30,
    display: 36,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
};

export const STRINGS = {
  english: {
    appName: 'TATD Driver',
    login: {
      title: 'Welcome Back',
      subtitle: 'Sign in to continue driving',
      mobilePlaceholder: 'Enter 10-digit mobile number',
      mobileLabel: 'Mobile Number',
      submitButton: 'Send OTP',
      loading: 'Sending OTP...',
      errors: {
        emptyMobile: 'Please enter your mobile number',
        invalidMobile: 'Please enter a valid 10-digit mobile number',
        networkError: 'No internet connection. Please try again.',
        serverError: 'Something went wrong. Please try again.',
      },
    },
    otp: {
      title: 'Verify OTP',
      subtitle: 'Enter the OTP sent to',
      otpLabel: 'Enter OTP',
      otpPlaceholder: 'Enter 4-digit OTP',
      submitButton: 'Verify OTP',
      resendButton: 'Resend OTP',
      loading: 'Verifying...',
      errors: {
        emptyOtp: 'Please enter the OTP',
        invalidOtp: 'Please enter a valid 4-digit OTP',
        incorrectOtp: 'Invalid OTP. Please try again.',
        expiredOtp: 'OTP has expired. Please request a new one.',
        networkError: 'No internet connection. Please try again.',
        serverError: 'Something went wrong. Please try again.',
      },
    },
    dashboard: {
      welcome: 'Welcome,',
      driver: 'Driver',
      mobileLabel: 'Mobile',
      languageLabel: 'Language',
      currentLanguage: 'English',
      toggleLanguage: 'Switch to Hindi',
      logoutButton: 'Logout',
      stats: {
        trips: 'Total Trips',
        rating: 'Rating',
        earnings: 'Earnings',
      },
    },
    common: {
      back: 'Back',
      ok: 'OK',
      cancel: 'Cancel',
      retry: 'Retry',
    },
  },
  hindi: {
    appName: 'TATD ड्राइवर',
    login: {
      title: 'वापस स्वागत है',
      subtitle: 'ड्राइविंग जारी रखने के लिए साइन इन करें',
      mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
      mobileLabel: 'मोबाइल नंबर',
      submitButton: 'OTP भेजें',
      loading: 'OTP भेजा जा रहा है...',
      errors: {
        emptyMobile: 'कृपया अपना मोबाइल नंबर दर्ज करें',
        invalidMobile: 'कृपया एक वैध 10-अंकों का मोबाइल नंबर दर्ज करें',
        networkError: 'इंटरनेट कनेक्शन नहीं है। कृपया पुनः प्रयास करें।',
        serverError: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
      },
    },
    otp: {
      title: 'OTP सत्यापित करें',
      subtitle: 'इस नंबर पर भेजा गया OTP दर्ज करें',
      otpLabel: 'OTP दर्ज करें',
      otpPlaceholder: '4 अंकों का OTP दर्ज करें',
      submitButton: 'OTP सत्यापित करें',
      resendButton: 'OTP पुनः भेजें',
      loading: 'सत्यापित हो रहा है...',
      errors: {
        emptyOtp: 'कृपया OTP दर्ज करें',
        invalidOtp: 'कृपया एक वैध 4-अंकों का OTP दर्ज करें',
        incorrectOtp: 'अमान्य OTP। कृपया पुनः प्रयास करें।',
        expiredOtp: 'OTP समाप्त हो गया है। कृपया नया अनुरोध करें।',
        networkError: 'इंटरनेट कनेक्शन नहीं है। कृपया पुनः प्रयास करें।',
        serverError: 'कुछ गलत हो गया। कृपया पुनः प्रयास करें।',
      },
    },
    dashboard: {
      welcome: 'स्वागत है,',
      driver: 'ड्राइवर',
      mobileLabel: 'मोबाइल',
      languageLabel: 'भाषा',
      currentLanguage: 'हिंदी',
      toggleLanguage: 'English में बदलें',
      logoutButton: 'लॉगआउट',
      stats: {
        trips: 'कुल यात्राएं',
        rating: 'रेटिंग',
        earnings: 'कमाई',
      },
    },
    common: {
      back: 'वापस',
      ok: 'ठीक है',
      cancel: 'रद्द करें',
      retry: 'पुनः प्रयास',
    },
  },
};
