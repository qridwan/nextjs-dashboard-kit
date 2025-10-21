'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  getStoredTheme,
  setStoredTheme,
  resolveTheme,
  applyTheme,
  setupSystemThemeListener,
  markThemeInitialized,
} from '@/lib/theme-utils';
import { DEFAULT_THEME_CONFIG, type ThemeMode } from '@/lib/theme-config';

export interface UseThemeReturn {
  theme: ThemeMode;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  systemTheme: 'light' | 'dark';
}

/**
 * Hook for managing theme state and switching
 */
export function useTheme(): UseThemeReturn {
  const [theme, setThemeState] = useState<ThemeMode>(DEFAULT_THEME_CONFIG.mode);
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    setMounted(true);

    const stored = getStoredTheme();
    const initialTheme = stored || DEFAULT_THEME_CONFIG.mode;
    setThemeState(initialTheme);

    const resolved = resolveTheme(initialTheme);
    setSystemTheme(resolved);
    applyTheme(resolved);

    // Mark as initialized for transitions
    markThemeInitialized();
  }, []);

  // Listen to system theme changes
  useEffect(() => {
    const cleanup = setupSystemThemeListener(newSystemTheme => {
      setSystemTheme(newSystemTheme);

      // If current theme is 'system', update the applied theme
      if (theme === 'system') {
        applyTheme(newSystemTheme);
      }
    });

    return cleanup;
  }, [theme]);

  const resolvedTheme =
    theme === 'system' ? systemTheme : (theme as 'light' | 'dark');

  const setTheme = useCallback((newTheme: ThemeMode) => {
    setThemeState(newTheme);
    setStoredTheme(newTheme);

    const resolved = resolveTheme(newTheme);
    applyTheme(resolved);
  }, []);

  const toggleTheme = useCallback(() => {
    const newTheme = resolvedTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  }, [resolvedTheme, setTheme]);

  // Prevent hydration mismatch
  if (!mounted) {
    return {
      theme: 'system',
      resolvedTheme: 'light',
      setTheme: () => {},
      toggleTheme: () => {},
      systemTheme: 'light',
    };
  }

  return {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
    systemTheme,
  };
}
