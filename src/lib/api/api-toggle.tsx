'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';

import { API_MODE } from './config';
import { toggleMockAPI } from './init';

/**
 * API Mode Toggle Component
 * Allows switching between mock and real API in development
 */
export function APIToggle() {
  const [isMock, setIsMock] = useState(API_MODE === 'mock');

  if (process.env.NODE_ENV !== 'development') {
    return null; // Only show in development
  }

  const handleToggle = () => {
    const newMode = !isMock;
    setIsMock(newMode);
    toggleMockAPI(newMode);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        onClick={handleToggle}
        size="sm"
        variant="outline"
        className="shadow-lg"
        title={`Currently using ${isMock ? 'Mock' : 'Real'} API. Click to switch.`}
      >
        {isMock ? '🎭' : '🌐'} API: {isMock ? 'Mock' : 'Real'}
      </Button>
    </div>
  );
}
