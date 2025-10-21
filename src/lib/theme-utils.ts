/**
 * nextjs-dashboard-kit Theme Utilities
 * Helper functions for theme management
 */

import { THEME_STORAGE_KEY, type ThemeMode } from './theme-config';

/**
 * Get the system's preferred color scheme
 */
export function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light';

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

/**
 * Get the stored theme preference from localStorage
 */
export function getStoredTheme(): ThemeMode | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && ['light', 'dark', 'system'].includes(stored)) {
      return stored as ThemeMode;
    }
  } catch (error) {
    console.error('Error reading theme from localStorage:', error);
  }

  return null;
}

/**
 * Store theme preference in localStorage
 */
export function setStoredTheme(theme: ThemeMode): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error('Error storing theme in localStorage:', error);
  }
}

/**
 * Resolve the actual theme to apply based on mode and system preference
 */
export function resolveTheme(mode: ThemeMode): 'light' | 'dark' {
  if (mode === 'system') {
    return getSystemTheme();
  }
  return mode;
}

/**
 * Apply theme to document root
 */
export function applyTheme(theme: 'light' | 'dark'): void {
  if (typeof window === 'undefined') return;

  const root = document.documentElement;

  // Remove both classes first
  root.classList.remove('light', 'dark');

  // Add the new theme class
  root.classList.add(theme);

  // Update meta theme-color for mobile browsers
  updateMetaThemeColor(theme);
}

/**
 * Update meta theme-color tag for mobile browsers
 */
function updateMetaThemeColor(theme: 'light' | 'dark'): void {
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const color = theme === 'dark' ? 'hsl(222.2, 84%, 4.9%)' : 'hsl(0, 0%, 100%)';

  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', color);
  } else {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = color;
    document.head.appendChild(meta);
  }
}

/**
 * Initialize theme on page load (to be called before hydration)
 */
export function initTheme(): void {
  if (typeof window === 'undefined') return;

  const storedTheme = getStoredTheme() || 'system';
  const resolvedTheme = resolveTheme(storedTheme);

  // Apply immediately to prevent flash
  document.documentElement.classList.add(resolvedTheme);
}

/**
 * Setup system theme change listener
 */
export function setupSystemThemeListener(
  callback: (theme: 'light' | 'dark') => void
): () => void {
  if (typeof window === 'undefined') return () => {};

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const handler = (e: MediaQueryListEvent | MediaQueryList) => {
    callback(e.matches ? 'dark' : 'light');
  };

  // Modern browsers
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }
  // Fallback for older browsers
  else {
    mediaQuery.addListener(handler);
    return () => mediaQuery.removeListener(handler);
  }
}

/**
 * Get contrast ratio between two colors (for accessibility)
 */
export function getContrastRatio(_color1: string, _color2: string): number {
  // This is a simplified version - you might want to use a library like polished
  // for more accurate color contrast calculations
  return 4.5; // Placeholder
}

/**
 * Check if theme transitions should be enabled
 */
export function shouldEnableTransitions(): boolean {
  if (typeof window === 'undefined') return true;

  // Disable transitions on first load
  return document.documentElement.classList.contains('theme-initialized');
}

/**
 * Mark theme as initialized
 */
export function markThemeInitialized(): void {
  if (typeof window === 'undefined') return;
  document.documentElement.classList.add('theme-initialized');
}
