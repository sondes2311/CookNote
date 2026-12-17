
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from 'react';

import type { ReactNode } from 'react';

import { lightColors, darkColors } from './colors';
import type { ThemeColors } from './colors';

import { storage } from '@/store/storage';

export type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

interface ThemeProviderProps {
  children: ReactNode;
}

const THEME_KEY = 'cooknote-theme';

const ThemeContext = createContext<
  ThemeContextValue | undefined
>(undefined);

function getInitialTheme(): ThemeMode {
  return storage.getString(THEME_KEY) === 'dark'
    ? 'dark'
    : 'light';
}

export function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const [mode, setMode] =
    useState<ThemeMode>(getInitialTheme);

  const setTheme = useCallback(
    (newMode: ThemeMode) => {
      storage.set(THEME_KEY, newMode);
      setMode(newMode);
    },
    [],
  );

  const toggleTheme = useCallback(() => {
    setTheme(mode === 'light' ? 'dark' : 'light');
  }, [mode, setTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      colors: mode === 'dark'
        ? darkColors
        : lightColors,
      isDark: mode === 'dark',
      toggleTheme,
      setTheme,
    }),
    [mode, toggleTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error(
      'useTheme must be used inside ThemeProvider',
    );
  }

  return context;
}
