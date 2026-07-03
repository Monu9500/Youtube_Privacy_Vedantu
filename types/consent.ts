export type ConsentStatus = 'enabled' | 'paused' | 'disabled';

export interface ConsentItem {
  id: string;
  title: string;
  description: string;
  status: ConsentStatus;
  category: string;
}
