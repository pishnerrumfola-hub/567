export type Subject = {
  id: string;
  name: string;
  icon: string;
  color: string;
};

export type Task = {
  id: string;
  title: string;
  subjectId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
  waterReward: number;
  fertilizerReward: number;
  pointsReward: number;
  timeSpent?: number;
};

export type UserState = {
  points: number;
  water: number;
  fertilizer: number;
  plantStage: number;
  plantProgress: number;
  harvestCount: number;
};
