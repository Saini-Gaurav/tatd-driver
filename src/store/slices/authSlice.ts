import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { loginApi, verifyOtpApi } from '../../services/api';
import type { AuthState } from '../../types';

const initialState: AuthState = {
  mobile: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

export const loginDriver = createAsyncThunk(
  'auth/login',
  async (mobile: string, { rejectWithValue }) => {
    try {
      const response = await loginApi(mobile);
      // Only block navigation on explicit hard-failure messages
      if (response.status === false && response.message) {
        const msg = response.message.toLowerCase();
        if (
          msg.includes('invalid mobile') ||
          msg.includes('not registered') ||
          msg.includes('blocked')
        ) {
          return rejectWithValue(response.message);
        }
      }
      // Always navigate to OTP screen on HTTP 200 — OTP is sent regardless
      return { mobile };
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'An unexpected error occurred';
      return rejectWithValue(message);
    }
  }
);

export const verifyOtp = createAsyncThunk(
  'auth/verifyOtp',
  async (
    { mobile, otp }: { mobile: string; otp: string },
    { rejectWithValue }
  ) => {
    try {
  const response = await verifyOtpApi(mobile, otp.replace(/\s/g, '').trim());
  // Navigate to dashboard on any successful response
  // whether status is true or false — let server message guide UX
  if (response.status === false) {
    const msg = (response.message || '').toLowerCase();
    if (msg.includes('expired')) {
      return rejectWithValue('OTP has expired. Please request a new one.');
    }
    if (msg.includes('invalid') || msg.includes('incorrect') || msg.includes('wrong')) {
      return rejectWithValue('Invalid OTP. Please check and try again.');
    }
    return rejectWithValue(response.message || 'OTP verification failed');
  }
  return { mobile, token: response.data?.token || 'authenticated' };
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : 'An unexpected error occurred';
  return rejectWithValue(message);
}
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.mobile = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      state.loading = false;
    },
    setMobile: (state, action: PayloadAction<string>) => {
      state.mobile = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginDriver.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginDriver.fulfilled, (state, action) => {
        state.loading = false;
        state.mobile = action.payload.mobile;
        state.error = null;
      })
      .addCase(loginDriver.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    builder
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.mobile = action.payload.mobile;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, logout, setMobile } = authSlice.actions;
export default authSlice.reducer;
