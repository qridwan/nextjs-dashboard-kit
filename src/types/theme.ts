/**
 * Theme-related type definitions
 */

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
}

export interface ThemeColorScheme {
  light: string;
  dark: string;
}

export interface ThemePreset {
  name: string;
  description: string;
  colors: {
    primary: ThemeColorScheme;
    secondary: ThemeColorScheme;
    accent: ThemeColorScheme;
  };
}

export interface ThemeState {
  mode: ThemeMode;
  resolvedTheme: ResolvedTheme;
  systemTheme: ResolvedTheme;
}
