'use client';

import { useEffect } from 'react';
import { initTheme } from '@/lib/theme-utils';

/**
 * Theme Provider Component
 * Initializes theme before React hydration to prevent flash
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initTheme();
  }, []);

  return <>{children}</>;
}

/**
 * Theme Initializer Script
 * This should be placed in the <head> to run before hydration
 */
export function ThemeScript() {
  const themeScript = `
    (function() {
      try {
        const THEME_STORAGE_KEY = 'nextjs-dashboard-kit-theme';

        function getSystemTheme() {
          return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }

        function getStoredTheme() {
          try {
            const stored = localStorage.getItem(THEME_STORAGE_KEY);
            if (stored && ['light', 'dark', 'system'].includes(stored)) {
              return stored;
            }
          } catch (e) {}
          return 'system';
        }

        function resolveTheme(mode) {
          return mode === 'system' ? getSystemTheme() : mode;
        }

        const storedTheme = getStoredTheme();
        const resolvedTheme = resolveTheme(storedTheme);

        document.documentElement.classList.add(resolvedTheme);

        // Update meta theme-color
        const color = resolvedTheme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 100%)';
        const meta = document.createElement('meta');
        meta.name = 'theme-color';
        meta.content = color;
        document.head.appendChild(meta);
      } catch (e) {
        console.error('Error initializing theme:', e);
      }
    })();
  `;

  return (
    <script
      dangerouslySetInnerHTML={{ __html: themeScript }}
      suppressHydrationWarning
    />
  );
}
