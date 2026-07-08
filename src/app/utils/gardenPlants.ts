import { getUserTools, getTodayProgress, type Tool } from './toolSystem';

export type PlantStage = 'seed' | 'sprout' | 'bud' | 'flower';

export interface GardenPlant {
  id: string;
  toolId: string;
  toolName: string;
  toolIcon: string;
  stage: PlantStage;
  dailyProgress: number; // 0-4 tasks completed today
  totalProgress: number; // All-time completed tasks
}

export function getPlantStage(dailyProgress: number): PlantStage {
  if (dailyProgress === 0) return 'seed';
  if (dailyProgress === 1) return 'sprout';
  if (dailyProgress >= 2 && dailyProgress < 4) return 'bud';
  return 'flower'; // All 4 daily tasks complete
}

export function initializeGardenPlants(): GardenPlant[] {
  const tools = getUserTools();
  const plants: GardenPlant[] = [];

  tools.forEach(tool => {
    const progress = getTodayProgress(tool.id);
    const stage = getPlantStage(progress.completed);

    // Get or create plant for this tool
    const savedPlants = localStorage.getItem('bloomGardenPlants');
    let existingPlant: GardenPlant | undefined;

    if (savedPlants) {
      const parsed = JSON.parse(savedPlants);
      existingPlant = parsed.find((p: GardenPlant) => p.toolId === tool.id);
    }

    plants.push({
      id: `plant-${tool.id}`,
      toolId: tool.id,
      toolName: tool.name,
      toolIcon: tool.icon,
      stage: stage,
      dailyProgress: progress.completed,
      totalProgress: existingPlant?.totalProgress || 0
    });
  });

  localStorage.setItem('bloomGardenPlants', JSON.stringify(plants));
  return plants;
}

export function updatePlantProgress(toolId: string, dailyCompleted: number): void {
  const plants = initializeGardenPlants();
  const plantIndex = plants.findIndex(p => p.toolId === toolId);

  if (plantIndex !== -1) {
    plants[plantIndex].dailyProgress = dailyCompleted;
    plants[plantIndex].stage = getPlantStage(dailyCompleted);
    plants[plantIndex].totalProgress += 1;
    localStorage.setItem('bloomGardenPlants', JSON.stringify(plants));
  }
}

export function getGardenPlants(): GardenPlant[] {
  return initializeGardenPlants();
}

export function getPlantForTool(toolId: string): GardenPlant | null {
  const plants = getGardenPlants();
  return plants.find(p => p.toolId === toolId) || null;
}

export function getTotalFlowers(): number {
  const plants = getGardenPlants();
  return plants.filter(p => p.stage === 'flower').length;
}

export function getGardenScore(): number {
  const plants = getGardenPlants();
  const totalProgress = plants.reduce((acc, plant) => {
    return acc + (plant.dailyProgress / 4) * 100;
  }, 0);
  return Math.round(totalProgress);
}
