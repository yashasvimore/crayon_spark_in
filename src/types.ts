export type AgeGroup = '3-4' | '5-7';

export type ActivityId =
  | 'home'
  | 'coloring'
  | 'alphabet'
  | 'numbers'
  | 'stories'
  | 'puzzle'
  | 'drawing'
  | 'activities';

export interface ChildProfile {
  name: string;
  ageGroup: AgeGroup;
  avatar: string;
  stars: number;
}
