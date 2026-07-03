'use client';

import { useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { analyticsStats, activityTimeline, downloadItems } from '../lib/mockData';
import type { AnalyticsStat } from '../types/analytics';
import type { PrivacyActivity } from '../types/privacy';

export function usePrivacy() {
  const [analytics] = useLocalStorage<AnalyticsStat[]>('privacy-hub-analytics', analyticsStats);
  const [activity] = useLocalStorage<PrivacyActivity[]>('privacy-hub-activity', activityTimeline);
  const [downloads] = useLocalStorage<typeof downloadItems>('privacy-hub-downloads', downloadItems);

  const summary = useMemo(
    () => ({
      analyticsCount: analytics.length,
      activityCount: activity.length,
      downloadCount: downloads.length
    }),
    [activity.length, analytics.length, downloads.length]
  );

  return { analytics, activity, downloads, summary };
}
