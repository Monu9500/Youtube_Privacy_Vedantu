'use client';
import { useEffect } from 'react';
import { trackEvent } from '../../lib/analytics';

export function Analytics() {
  useEffect(() => {
    trackEvent('page_loaded', { timestamp: Date.now() });
  }, []);

  return null;
}
