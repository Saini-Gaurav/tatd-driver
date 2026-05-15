import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';
import { STRINGS } from '../constants';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Convenience hook for language strings
export const useStrings = () => {
  const language = useAppSelector((state) => state.language.current);
  return STRINGS[language];
};

// Auth selector hook
export const useAuth = () => {
  return useAppSelector((state) => state.auth);
};

// Language selector hook
export const useLanguage = () => {
  return useAppSelector((state) => state.language);
};
