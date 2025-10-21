'use client';

import { useEffect, useState } from 'react';

/**
 * Mounted Hook
 * Returns true after component has mounted (client-side)
 * Useful for preventing hydration mismatches
 *
 * @example
 * const mounted = useMounted();
 * if (!mounted) return null;
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
