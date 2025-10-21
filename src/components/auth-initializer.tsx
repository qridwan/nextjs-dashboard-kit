/**
 * Auth Initializer Component
 * Initializes authentication state on app load with mock bypass
 */

'use client';

import { useAuthInit } from '@/hooks/use-auth-init';

export function AuthInitializer() {
  useAuthInit();
  return null;
}
