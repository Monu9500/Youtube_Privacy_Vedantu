export interface DashboardMetric {
  id: string;
  title: string;
  description: string;
  value: string;
  delta: string;
  trend: 'up' | 'stable' | 'down';
}

export interface PrivacyScore {
  value: number;
  summary: string;
  recommendations: Array<{ id: string; title: string; detail: string }>;
}
