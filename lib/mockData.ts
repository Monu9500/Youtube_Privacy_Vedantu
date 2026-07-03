import type { ConsentItem } from '../types/consent';
import type { DashboardMetric, PrivacyScore } from '../types/dashboard';
import type { AnalyticsStat } from '../types/analytics';
import type { PrivacyActivity, HistoryRecord } from '../types/privacy';
import type { UserProfile } from '../types/user';

export const userProfile: UserProfile = {
  name: 'Rahul Sharma',
  email: 'rahul.sharma@example.com',
  role: 'Privacy Advocate',
  avatarLabel: 'RS'
};

export const privacyScore: PrivacyScore = {
  value: 87,
  summary: 'Your privacy settings are strong, with a few areas ready for improvement.',
  recommendations: [
    { id: '1', title: 'Pause search history', detail: 'Stop saving search activity to limit personalized tracking.' },
    { id: '2', title: 'Review personalized ads', detail: 'Adjust ad topics to reduce profile-based targeting.' },
    { id: '3', title: 'Update child controls', detail: 'Enable extra safeguards for family profiles and minors.' }
  ]
};

export const statCards = [
  { id: 'privacy-score', label: 'Privacy score', value: '87 / 100', icon: 'sparkles' },
  { id: 'consent-completion', label: 'Consent reviewed', value: '92%', icon: 'shield' },
  { id: 'activity-items', label: 'Recent events', value: '18 updates', icon: 'trend' },
  { id: 'download-count', label: 'Data exports', value: '2 requests', icon: 'download' }
];

export const dashboardMetrics: DashboardMetric[] = [
  { id: '1', title: 'Active consents', description: 'Core permissions currently enabled.', value: '7 / 8', delta: '+4%', trend: 'up' },
  { id: '2', title: 'History retention', description: 'Activities retained within the last 30 days.', value: '41%', delta: '-3%', trend: 'down' },
  { id: '3', title: 'Ad personalization', description: 'Interest-based ad exposure managed.', value: 'Opted in', delta: 'Stable', trend: 'stable' }
];

export const analyticsStats: AnalyticsStat[] = [
  { id: 'a1', label: 'Consent changes', value: '12', change: '+17%', color: 'success' },
  { id: 'a2', label: 'History deletions', value: '5', change: '+25%', color: 'info' },
  { id: 'a3', label: 'Downloads', value: '2', change: '+100%', color: 'primary' },
  { id: 'a4', label: 'Data requests', value: '1', change: 'Stable', color: 'warning' }
];

export const consentItems: ConsentItem[] = [
  {
    id: 'watch-history',
    title: 'Watch history',
    description: 'Save your watch activity to improve recommendations and make your timeline more useful.',
    status: 'enabled',
    category: 'History'
  },
  {
    id: 'search-history',
    title: 'Search history',
    description: 'Remember your searches so YouTube can surface faster, more relevant results.',
    status: 'enabled',
    category: 'History'
  },
  {
    id: 'personalized-ads',
    title: 'Personalized ads',
    description: 'Allow tailored ads based on your watch behavior and preferences.',
    status: 'enabled',
    category: 'Ads'
  },
  {
    id: 'analytics',
    title: 'Analytics and diagnostics',
    description: 'Share usage signals that help improve reliability and quality.',
    status: 'enabled',
    category: 'Data'
  },
  {
    id: 'voice-input',
    title: 'Voice and audio recording',
    description: 'Process voice commands when you ask YouTube to search or control playback.',
    status: 'paused',
    category: 'Permissions'
  }
];

export const activityTimeline: PrivacyActivity[] = [
  { id: 'log1', date: '2026-07-02', title: 'Search history paused', description: 'You paused search history for better privacy.', category: 'History' },
  { id: 'log2', date: '2026-07-01', title: 'Download requested', description: 'A personal data export was created and is ready to download.', category: 'Download' },
  { id: 'log3', date: '2026-06-28', title: 'Consent review completed', description: 'All active consents were reviewed and confirmed.', category: 'Consent' }
];

export const watchHistoryRecords: HistoryRecord[] = [
  { id: 'w1', title: 'YouTube Privacy update video', detail: 'Watched 28 minutes · Saved to history', timestamp: '2026-06-30 18:22', status: 'Saved' },
  { id: 'w2', title: 'Digital safety tips', detail: 'Watched 12 minutes · Saved to history', timestamp: '2026-06-29 11:08', status: 'Saved' }
];

export const searchHistoryRecords: HistoryRecord[] = [
  { id: 's1', title: 'How does DPDP Act work', detail: 'Search saved in history', timestamp: '2026-06-30 09:15', status: 'Saved' },
  { id: 's2', title: 'YouTube privacy settings 2026', detail: 'Search saved in history', timestamp: '2026-06-29 20:44', status: 'Saved' }
];

export const downloadItems = [
  { id: 'd1', title: 'Watch History', size: 28_000_000, status: 'Ready' },
  { id: 'd2', title: 'Search History', size: 14_000_000, status: 'Ready' },
  { id: 'd3', title: 'Account preferences', size: 5_600_000, status: 'Ready' }
];

export const warningTopics = [
  { id: 'p1', title: 'Personal data removal', detail: 'Deleting data may change your recommendations and history.' },
  { id: 'p2', title: 'Consent withdrawal', detail: 'Withdrawn consent can affect some personalized features.' }
];
