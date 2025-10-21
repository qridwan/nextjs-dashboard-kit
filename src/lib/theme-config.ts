/**
 * nextjs-dashboard-kit Theme Configuration
 * Centralized theme settings and constants
 */

export const THEME_STORAGE_KEY = 'nextjs-dashboard-kit-theme';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeConfig {
  mode: ThemeMode;
  enableTransitions: boolean;
  respectSystemPreference: boolean;
}

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  mode: 'system',
  enableTransitions: true,
  respectSystemPreference: true,
};

/**
 * nextjs-dashboard-kit Brand Colors
 */
export const BRAND_COLORS = {
  primary: {
    light: 'hsl(221, 83%, 53%)',
    dark: 'hsl(217, 91%, 60%)',
  },
  secondary: {
    light: 'hsl(262, 83%, 58%)',
    dark: 'hsl(262, 80%, 65%)',
  },
  accent: {
    light: 'hsl(174, 62%, 47%)',
    dark: 'hsl(174, 55%, 52%)',
  },
} as const;

/**
 * Theme presets for quick switching
 */
export const THEME_PRESETS = {
  'nextjs-dashboard-kit': {
    name: 'nextjs-dashboard-kit',
    description: 'nextjs-dashboard-kit theme',
    colors: BRAND_COLORS,
  },
  ocean: {
    name: 'Ocean',
    description: 'Deep blue ocean-inspired theme',
    colors: {
      primary: {
        light: 'hsl(199, 89%, 48%)',
        dark: 'hsl(199, 89%, 60%)',
      },
      secondary: {
        light: 'hsl(174, 62%, 47%)',
        dark: 'hsl(174, 55%, 52%)',
      },
      accent: {
        light: 'hsl(142, 76%, 36%)',
        dark: 'hsl(142, 71%, 45%)',
      },
    },
  },
  sunset: {
    name: 'Sunset',
    description: 'Warm sunset-inspired theme',
    colors: {
      primary: {
        light: 'hsl(14, 90%, 53%)',
        dark: 'hsl(14, 85%, 60%)',
      },
      secondary: {
        light: 'hsl(38, 92%, 50%)',
        dark: 'hsl(38, 100%, 60%)',
      },
      accent: {
        light: 'hsl(340, 82%, 52%)',
        dark: 'hsl(340, 75%, 60%)',
      },
    },
  },
} as const;

export type ThemePreset = keyof typeof THEME_PRESETS;
