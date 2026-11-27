'use client';

import { useEffect } from 'react';

export const AnalyticsTracker: React.FC = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Do not count CMS admin navigation as portfolio public visits
    if (window.location.pathname.startsWith('/cms')) return;

    try {
      const sessionKey = 'leticia_pv_' + new Date().toISOString().slice(0, 10);
      if (!sessionStorage.getItem(sessionKey)) {
        sessionStorage.setItem(sessionKey, '1');
        fetch('/api/analytics/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'pageview',
            path: window.location.pathname,
            referrer: document.referrer ? new URL(document.referrer).hostname : 'direct'
          })
        }).catch(() => {});
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  return null;
};
