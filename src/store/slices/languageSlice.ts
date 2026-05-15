import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { switchLanguageApi } from '../../services/api';
import type { LanguageState } from '../../types';

const initialState: LanguageState = {
  current: 'english',
  loading: false,
  error: null,
};

export const switchLanguage = createAsyncThunk(
  'language/switch',
  async (language: 'english' | 'hindi', { rejectWithValue }) => {
    try {
      const response = await switchLanguageApi(language);
      if (response.status) {
        return language;
      } else {
        return rejectWithValue(response.message || 'Failed to update language');
      }
    } catch (error: unknown) {
      // On network error, still update locally for better UX
      return language;
    }
  }
);

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    clearLanguageError: (state) => {
      state.error = null;
    },
    setLanguageLocally: (state, action) => {
      state.current = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(switchLanguage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(switchLanguage.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
        state.error = null;
      })
      .addCase(switchLanguage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearLanguageError, setLanguageLocally } = languageSlice.actions;
export default languageSlice.reducer;
