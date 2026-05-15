export const validateMobile = (mobile: string): string | null => {
  if (!mobile.trim()) {
    return 'empty';
  }
  const mobileRegex = /^[6-9]\d{9}$/;
  if (!mobileRegex.test(mobile.trim())) {
    return 'invalid';
  }
  return null;
};

export const validateOtp = (otp: string): string | null => {
  if (!otp.trim()) {
    return 'empty';
  }
  const otpRegex = /^\d{4}$/;
  if (!otpRegex.test(otp.trim())) {
    return 'invalid';
  }
  return null;
};

export const formatMobile = (mobile: string): string => {
  // Remove non-digits
  return mobile.replace(/\D/g, '').slice(0, 10);
};

export const maskMobile = (mobile: string): string => {
  if (mobile.length !== 10) return mobile;
  return `${mobile.slice(0, 2)}XXXXXX${mobile.slice(8)}`;
};
