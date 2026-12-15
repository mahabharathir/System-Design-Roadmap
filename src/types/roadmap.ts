export interface RoadmapTopic {
  id: string;
  label: string;
  isCustom?: boolean;
}

export interface ResourceLink {
  id: string;
  title: string;
  url: string;
}

export interface RoadmapWeek {
  weekNumber: number;
  month: 1 | 2 | 3;
  title: string;
  milestonePercent: number;
  summary: string;
  topics: RoadmapTopic[];
}

export interface RoadmapUserState {
  completedTopicIds: string[];
  notesByWeek: Record<number, string>;
  customTopicsByWeek: Record<number, RoadmapTopic[]>;
  resourcesByWeek: Record<number, ResourceLink[]>;
}

export type ActiveTab = 'roadmap' | 'monthly' | 'notes' | 'guide';
export type StatusFilter = 'all' | 'incomplete' | 'completed';
export type MonthFilter = 'all' | 1 | 2 | 3;
