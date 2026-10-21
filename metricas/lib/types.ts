export type Summary = {
  users: number;
  sessions: number;
  views: number;
  avgDuration: number;
  engagementRate: number;
  leads: number;
};

export type TrendPoint = {
  date: string;
  users: number;
  sessions: number;
};

export type BreakdownItem = {
  label: string;
  value: number;
};

export type PageItem = {
  path: string;
  views: number;
};

export type LocationItem = {
  city: string;
  region: string;
  users: number;
};

export type DashboardData = {
  days: number;
  summary: Summary;
  trend: TrendPoint[];
  sources: BreakdownItem[];
  pages: PageItem[];
  devices: BreakdownItem[];
  locations: LocationItem[];
  conversions: BreakdownItem[];
};

export type RealtimeData = {
  activeUsers: number;
  pages: BreakdownItem[];
  events: BreakdownItem[];
};
