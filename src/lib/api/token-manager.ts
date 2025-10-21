/**
 * Token Manager
 * Handles token storage, retrieval, and refresh logic
 * Supports both localStorage and cookies for SSR compatibility
 */

import { TOKEN_KEYS } from './config';

class TokenManager {
  /**
   * Get access token from storage
   */
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEYS.ACCESS_TOKEN);
  }

  /**
   * Get refresh token from storage
   */
  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEYS.REFRESH_TOKEN);
  }

  /**
   * Set access token in storage and cookies
   */
  setAccessToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TOKEN_KEYS.ACCESS_TOKEN, token);
    // Also set in cookies for SSR
    document.cookie = `${TOKEN_KEYS.ACCESS_TOKEN}=${token}; path=/; max-age=3600; SameSite=Lax`;
  }

  /**
   * Set refresh token in storage and cookies
   */
  setRefreshToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(TOKEN_KEYS.REFRESH_TOKEN, token);
    // Also set in cookies for SSR (longer expiry)
    document.cookie = `${TOKEN_KEYS.REFRESH_TOKEN}=${token}; path=/; max-age=604800; SameSite=Lax`;
  }

  /**
   * Set both tokens
   */
  setTokens(accessToken: string, refreshToken: string): void {
    this.setAccessToken(accessToken);
    this.setRefreshToken(refreshToken);
  }

  /**
   * Clear all tokens from storage and cookies
   */
  clearTokens(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(TOKEN_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(TOKEN_KEYS.REFRESH_TOKEN);
    // Clear cookies
    document.cookie = `${TOKEN_KEYS.ACCESS_TOKEN}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    document.cookie = `${TOKEN_KEYS.REFRESH_TOKEN}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
  }

  /**
   * Check if user is authenticated (has valid tokens)
   */
  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}

// Export singleton instance
export const tokenManager = new TokenManager();
