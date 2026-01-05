
export interface DailyData {
  Date: string;
  TotalImpressions: number;
  TotalClicks: number;
  [key: string]: any; // Allow for raw project data
}

export interface CreativeData {
  Creative: string;
  Impressions: number;
  CTR: number;
}

export interface SourceData {
  "Top Sources": string;
  Impressions: number;
}

export enum TabType {
  Daily = 'Daily',
  Creatives = 'Creatives',
  Sources = 'Top sources'
}

export interface DashboardState {
  daily: DailyData[];
  creatives: CreativeData[];
  sources: SourceData[];
  loading: boolean;
  error: string | null;
}
