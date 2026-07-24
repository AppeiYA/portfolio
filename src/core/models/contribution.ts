export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4; // 0 = none, 1 = light green, ..., 4 = dark green
}

export interface ActivityItem {
  id: string;
  type: 'commit' | 'pull_request' | 'release' | 'star' | 'issue';
  title: string;
  repo: string;
  timestamp: string;
  details?: string;
  link?: string;
}
