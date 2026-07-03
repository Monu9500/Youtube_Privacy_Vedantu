export interface AnalyticsStat {
  id: string;
  label: string;
  value: string;
  change: string;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}
