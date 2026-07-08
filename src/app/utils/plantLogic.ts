// Legacy file - kept for backwards compatibility
// The new garden system uses gardenPlants.ts

export type PlantStage = 'seed' | 'sprout' | 'bud' | 'flower';

export interface Goal {
  id: number;
  title: string;
  category: string;
  progress: number;
  target: number;
  plantStage: PlantStage;
  size: 'small' | 'medium' | 'large';
}

export function getPlantStage(progress: number, target: number): PlantStage {
  const percentage = (progress / target) * 100;
  if (percentage === 0) return 'seed';
  if (percentage > 0 && percentage < 50) return 'sprout';
  if (percentage >= 50 && percentage < 100) return 'bud';
  return 'flower';
}

export function getFlowerCount(goals: Goal[]): number {
  return goals.filter(g => g.plantStage === 'flower').length;
}

export function initializeGoals(): Goal[] {
  return [];
}

export function updateGoalProgress(goalId: number, newProgress: number): Goal[] {
  return [];
}
