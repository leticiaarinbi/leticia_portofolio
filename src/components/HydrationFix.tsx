'use client';

import { useEffect } from 'react';

// Intercept and suppress console hydration warnings specifically triggered by
// third-party browser extensions (e.g. Bitdefender TrafficLight injecting bis_skin_checked)
if (typeof window !== 'undefined') {
  const originalConsoleError = console.error;
  console.error = (...args: unknown[]) => {
    const fullMessage = args
      .map((arg) => (typeof arg === 'string' ? arg : JSON.stringify(arg) || ''))
      .join(' ');

    if (
      fullMessage.includes('bis_skin_checked') ||
      fullMessage.includes('bis_register') ||
      fullMessage.includes('__processed_')
    ) {
      return;
    }

    originalConsoleError(...args);
  };
}

export function HydrationFix() {
  useEffect(() => {
    // Clean up any attributes injected by browser extensions
    try {
      document.querySelectorAll('[bis_skin_checked]').forEach((el) => {
        el.removeAttribute('bis_skin_checked');
      });
    } catch {
      // Ignore in case querySelector fails
    }
  }, []);

  return null;
}
