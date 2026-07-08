export interface Tool {
  id: string;
  name: string;
  icon: string;
  financialGoal: string;
  description: string;
  surveyGoal: string;
  color: string;
  streak: number;
  lastCompleted: string | null;
  currentLevel: number;
}

export interface DailyGoal {
  id: string;
  toolId: string;
  level: number;
  day: number;
  difficulty: 'beginner' | 'advanced';
  goal: string;
  type: 'video' | 'article' | 'action';
  bloomReward: string;
  completed: boolean;
  completedDate?: string;
}

const toolsData: Tool[] = [
  {
    id: 'watering-can',
    name: 'Watering Can',
    icon: '💧',
    financialGoal: 'Learning consistently',
    description: 'Complete short financial lessons consistently',
    surveyGoal: 'Teach me money basics',
    color: 'blue',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'shovel',
    name: 'Shovel',
    icon: '🪏',
    financialGoal: 'Investing',
    description: 'Learn about ETFs, stocks, and long-term investing',
    surveyGoal: 'Learning to invest',
    color: 'purple',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'fertilizer',
    name: 'Fertilizer',
    icon: '🧪',
    financialGoal: 'Saving money',
    description: 'Add money to savings to grow your garden',
    surveyGoal: 'Saving money',
    color: 'emerald',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'pruning-shears',
    name: 'Pruning Shears',
    icon: '✂️',
    financialGoal: 'Cutting expenses',
    description: 'Remove bad spending habits or cancel subscriptions',
    surveyGoal: 'Managing subscriptions',
    color: 'red',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'rake',
    name: 'Rake',
    icon: '🍂',
    financialGoal: 'Organizing finances',
    description: 'Sort expenses into needs, wants, and savings',
    surveyGoal: 'Budgeting better',
    color: 'amber',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'gloves',
    name: 'Gloves',
    icon: '🧤',
    financialGoal: 'Financial protection',
    description: 'Learn about scams, safe investing, passwords, or risk',
    surveyGoal: 'Building career confidence',
    color: 'indigo',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'trowel',
    name: 'Trowel',
    icon: '🌿',
    financialGoal: 'Small beginner steps',
    description: 'Complete tiny goals like saving $1 or learning one term',
    surveyGoal: 'Help me start a goal',
    color: 'lime',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'seeds',
    name: 'Seeds',
    icon: '🌰',
    financialGoal: 'Starting a new goal',
    description: 'Create goals like "save $100" or "learn investing basics"',
    surveyGoal: 'Help me start a goal',
    color: 'green',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'wheelbarrow',
    name: 'Wheelbarrow',
    icon: '🛞',
    financialGoal: 'Moving money with purpose',
    description: 'Transfer into savings, emergency fund, or investment account',
    surveyGoal: 'Help me grow faster',
    color: 'orange',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'hoe',
    name: 'Hoe',
    icon: '⚒️',
    financialGoal: 'Breaking bad habits',
    description: 'Identify spending patterns that stop your growth',
    surveyGoal: 'Help me cut spending',
    color: 'rose',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  },
  {
    id: 'fork',
    name: 'Fork',
    icon: '🔱',
    financialGoal: 'Digging deeper',
    description: 'Take advanced lessons on investing, budgeting, or career growth',
    surveyGoal: 'Help me stay consistent',
    color: 'teal',
    streak: 0,
    lastCompleted: null,
    currentLevel: 1
  }
];

// Daily goals organized by tool, level, and day
const goalsDatabase: DailyGoal[] = [
  // FERTILIZER SPREADER - Saving Money (Levels 1-10)
  // Level 1 - Day 1
  { id: 'fert-1-1-b1', toolId: 'fertilizer', level: 1, day: 1, difficulty: 'beginner', goal: 'Learn why emergency funds matter', type: 'video', bloomReward: 'Seed planted', completed: false },
  { id: 'fert-1-1-b2', toolId: 'fertilizer', level: 1, day: 1, difficulty: 'beginner', goal: 'Read: How to start saving with $1', type: 'article', bloomReward: 'Soil added', completed: false },
  { id: 'fert-1-1-b3', toolId: 'fertilizer', level: 1, day: 1, difficulty: 'beginner', goal: 'Save $1 today', type: 'action', bloomReward: 'First sprout', completed: false },
  { id: 'fert-1-1-a1', toolId: 'fertilizer', level: 1, day: 1, difficulty: 'advanced', goal: 'Set up automatic savings transfer', type: 'action', bloomReward: 'Garden automation unlocked', completed: false },

  // Level 1 - Day 2
  { id: 'fert-1-2-b1', toolId: 'fertilizer', level: 1, day: 2, difficulty: 'beginner', goal: 'Watch: The power of compound savings', type: 'video', bloomReward: 'Water added', completed: false },
  { id: 'fert-1-2-b2', toolId: 'fertilizer', level: 1, day: 2, difficulty: 'beginner', goal: 'Track where your money went yesterday', type: 'action', bloomReward: 'Growth tracked', completed: false },
  { id: 'fert-1-2-b3', toolId: 'fertilizer', level: 1, day: 2, difficulty: 'beginner', goal: 'Save $5 today', type: 'action', bloomReward: 'Stem strengthens', completed: false },
  { id: 'fert-1-2-a1', toolId: 'fertilizer', level: 1, day: 2, difficulty: 'advanced', goal: 'Calculate your monthly savings potential', type: 'action', bloomReward: 'Blueprint created', completed: false },

  // Level 1 - Day 3
  { id: 'fert-1-3-b1', toolId: 'fertilizer', level: 1, day: 3, difficulty: 'beginner', goal: 'Read: 5 ways to save without feeling deprived', type: 'article', bloomReward: 'New leaf', completed: false },
  { id: 'fert-1-3-b2', toolId: 'fertilizer', level: 1, day: 3, difficulty: 'beginner', goal: 'Skip one purchase today and save the money', type: 'action', bloomReward: 'Savings win', completed: false },
  { id: 'fert-1-3-b3', toolId: 'fertilizer', level: 1, day: 3, difficulty: 'beginner', goal: 'Set a savings goal: "I want to save $X by Y date"', type: 'action', bloomReward: 'Goal seed planted', completed: false },
  { id: 'fert-1-3-a1', toolId: 'fertilizer', level: 1, day: 3, difficulty: 'advanced', goal: 'Open a high-yield savings account', type: 'action', bloomReward: 'Premium soil', completed: false },

  // SHOVEL - Investing (Levels 1-10)
  // Level 1 - Day 1
  { id: 'shov-1-1-b1', toolId: 'shovel', level: 1, day: 1, difficulty: 'beginner', goal: 'Watch: What is a stock?', type: 'video', bloomReward: 'Knowledge seed', completed: false },
  { id: 'shov-1-1-b2', toolId: 'shovel', level: 1, day: 1, difficulty: 'beginner', goal: 'Read: Stocks vs ETFs explained simply', type: 'article', bloomReward: 'Understanding grows', completed: false },
  { id: 'shov-1-1-b3', toolId: 'shovel', level: 1, day: 1, difficulty: 'beginner', goal: 'Look up one stock ticker symbol (like AAPL or TSLA)', type: 'action', bloomReward: 'Market awareness', completed: false },
  { id: 'shov-1-1-a1', toolId: 'shovel', level: 1, day: 1, difficulty: 'advanced', goal: 'Research which investing app to use', type: 'action', bloomReward: 'Tools prepared', completed: false },

  // Level 1 - Day 2
  { id: 'shov-1-2-b1', toolId: 'shovel', level: 1, day: 2, difficulty: 'beginner', goal: 'Watch: What is an ETF?', type: 'video', bloomReward: 'Diversification learned', completed: false },
  { id: 'shov-1-2-b2', toolId: 'shovel', level: 1, day: 2, difficulty: 'beginner', goal: 'Read: Why index funds are beginner-friendly', type: 'article', bloomReward: 'Strategy unlocked', completed: false },
  { id: 'shov-1-2-b3', toolId: 'shovel', level: 1, day: 2, difficulty: 'beginner', goal: 'Quiz: Is diversification good or bad?', type: 'action', bloomReward: 'Knowledge checked', completed: false },
  { id: 'shov-1-2-a1', toolId: 'shovel', level: 1, day: 2, difficulty: 'advanced', goal: 'Create a practice watchlist with 3 stocks or ETFs', type: 'action', bloomReward: 'Portfolio foundation', completed: false },

  // Level 1 - Day 3
  { id: 'shov-1-3-b1', toolId: 'shovel', level: 1, day: 3, difficulty: 'beginner', goal: 'Read: Understanding compound interest', type: 'article', bloomReward: 'Growth math', completed: false },
  { id: 'shov-1-3-b2', toolId: 'shovel', level: 1, day: 3, difficulty: 'beginner', goal: 'Watch: Long-term investing mindset', type: 'video', bloomReward: 'Patience planted', completed: false },
  { id: 'shov-1-3-b3', toolId: 'shovel', level: 1, day: 3, difficulty: 'beginner', goal: 'Calculate: What would $100/month become in 10 years?', type: 'action', bloomReward: 'Future vision', completed: false },
  { id: 'shov-1-3-a1', toolId: 'shovel', level: 1, day: 3, difficulty: 'advanced', goal: 'Set up investment account with $25 minimum', type: 'action', bloomReward: 'Investor status', completed: false },

  // PRUNING SHEARS - Cutting Expenses
  // Level 1 - Day 1
  { id: 'prun-1-1-b1', toolId: 'pruning-shears', level: 1, day: 1, difficulty: 'beginner', goal: 'Watch: How small charges add up to big money', type: 'video', bloomReward: 'Awareness blooms', completed: false },
  { id: 'prun-1-1-b2', toolId: 'pruning-shears', level: 1, day: 1, difficulty: 'beginner', goal: 'List all your subscriptions', type: 'action', bloomReward: 'Weeds identified', completed: false },
  { id: 'prun-1-1-b3', toolId: 'pruning-shears', level: 1, day: 1, difficulty: 'beginner', goal: 'Read: The 30-day rule before subscribing', type: 'article', bloomReward: 'Protection learned', completed: false },
  { id: 'prun-1-1-a1', toolId: 'pruning-shears', level: 1, day: 1, difficulty: 'advanced', goal: 'Cancel one unused subscription today', type: 'action', bloomReward: 'First weed removed', completed: false },

  // RAKE - Organizing Finances
  // Level 1 - Day 1
  { id: 'rake-1-1-b1', toolId: 'rake', level: 1, day: 1, difficulty: 'beginner', goal: 'Watch: The 50/30/20 budget rule', type: 'video', bloomReward: 'Structure learned', completed: false },
  { id: 'rake-1-1-b2', toolId: 'rake', level: 1, day: 1, difficulty: 'beginner', goal: 'Track every purchase you make today', type: 'action', bloomReward: 'Awareness grows', completed: false },
  { id: 'rake-1-1-b3', toolId: 'rake', level: 1, day: 1, difficulty: 'beginner', goal: 'Read: Where does your money actually go?', type: 'article', bloomReward: 'Clarity gained', completed: false },
  { id: 'rake-1-1-a1', toolId: 'rake', level: 1, day: 1, difficulty: 'advanced', goal: 'Sort last week\'s spending into needs, wants, savings', type: 'action', bloomReward: 'Categories organized', completed: false },

  // WATERING CAN - Learning Consistently
  // Level 1 - Day 1
  { id: 'water-1-1-b1', toolId: 'watering-can', level: 1, day: 1, difficulty: 'beginner', goal: 'Watch: Why financial literacy matters', type: 'video', bloomReward: 'Foundation set', completed: false },
  { id: 'water-1-1-b2', toolId: 'watering-can', level: 1, day: 1, difficulty: 'beginner', goal: 'Read: 5 money terms everyone should know', type: 'article', bloomReward: 'Vocabulary grows', completed: false },
  { id: 'water-1-1-b3', toolId: 'watering-can', level: 1, day: 1, difficulty: 'beginner', goal: 'Define "net worth" in your own words', type: 'action', bloomReward: 'Concept mastered', completed: false },
  { id: 'water-1-1-a1', toolId: 'watering-can', level: 1, day: 1, difficulty: 'advanced', goal: 'Calculate your current net worth', type: 'action', bloomReward: 'Starting point marked', completed: false },

  // GLOVES - Financial Protection
  // Level 1 - Day 1
  { id: 'glove-1-1-b1', toolId: 'gloves', level: 1, day: 1, difficulty: 'beginner', goal: 'Watch: Common financial scams to avoid', type: 'video', bloomReward: 'Shield up', completed: false },
  { id: 'glove-1-1-b2', toolId: 'gloves', level: 1, day: 1, difficulty: 'beginner', goal: 'Read: How to create strong passwords', type: 'article', bloomReward: 'Security learned', completed: false },
  { id: 'glove-1-1-b3', toolId: 'gloves', level: 1, day: 1, difficulty: 'beginner', goal: 'Update one financial account password', type: 'action', bloomReward: 'Protection active', completed: false },
  { id: 'glove-1-1-a1', toolId: 'gloves', level: 1, day: 1, difficulty: 'advanced', goal: 'Set up two-factor authentication on bank account', type: 'action', bloomReward: 'Fort knox mode', completed: false },
];

const TOOLS_VERSION = '3.3';

export function initializeTools(): Tool[] {
  const savedVersion = localStorage.getItem('bloomToolsVersion');
  const saved = localStorage.getItem('bloomTools');

  // Force update if version changed
  if (savedVersion !== TOOLS_VERSION) {
    localStorage.setItem('bloomTools', JSON.stringify(toolsData));
    localStorage.setItem('bloomToolsVersion', TOOLS_VERSION);
    return toolsData;
  }

  if (saved) return JSON.parse(saved);
  localStorage.setItem('bloomTools', JSON.stringify(toolsData));
  localStorage.setItem('bloomToolsVersion', TOOLS_VERSION);
  return toolsData;
}

export function getUserTools(): Tool[] {
  const savedGoals = localStorage.getItem('bloomQuizAnswers');
  if (!savedGoals) return [];

  const answers = JSON.parse(savedGoals);
  const selectedGoals = answers[0]?.split(', ') || [];
  const selectedToolHelp = answers[3] || '';

  const tools = initializeTools();
  const userTools = tools.filter(tool =>
    selectedGoals.includes(tool.surveyGoal) ||
    tool.surveyGoal === selectedToolHelp
  );

  return userTools.length > 0 ? userTools : [tools[0], tools[1], tools[2]];
}

const GOALS_VERSION = '2.0';

export function initializeGoals(): DailyGoal[] {
  const savedVersion = localStorage.getItem('bloomGoalsVersion');
  const saved = localStorage.getItem('bloomDailyGoals');

  // Force update if version changed
  if (savedVersion !== GOALS_VERSION) {
    localStorage.setItem('bloomDailyGoals', JSON.stringify(goalsDatabase));
    localStorage.setItem('bloomGoalsVersion', GOALS_VERSION);
    return goalsDatabase;
  }

  if (saved) return JSON.parse(saved);
  localStorage.setItem('bloomDailyGoals', JSON.stringify(goalsDatabase));
  localStorage.setItem('bloomGoalsVersion', GOALS_VERSION);
  return goalsDatabase;
}

export function getTodaysGoalsForTool(toolId: string): DailyGoal[] {
  const goals = initializeGoals();
  const tools = initializeTools();
  const tool = tools.find(t => t.id === toolId);

  if (!tool) return [];

  const level = tool.currentLevel;
  const daysSinceStart = Math.floor((Date.now() - (tool.lastCompleted ? new Date(tool.lastCompleted).getTime() : Date.now())) / (1000 * 60 * 60 * 24));
  const day = (daysSinceStart % 3) + 1;

  const toolGoals = goals.filter(g =>
    g.toolId === toolId &&
    g.level === level &&
    g.day === day
  );

  return toolGoals;
}

export function completeGoal(goalId: string, toolId: string): void {
  const goals = initializeGoals();
  const goalIndex = goals.findIndex(g => g.id === goalId);

  if (goalIndex !== -1) {
    goals[goalIndex].completed = true;
    goals[goalIndex].completedDate = new Date().toISOString();
    localStorage.setItem('bloomDailyGoals', JSON.stringify(goals));
  }

  const tools = initializeTools();
  const toolIndex = tools.findIndex(t => t.id === toolId);

  if (toolIndex !== -1) {
    const today = new Date().toDateString();
    const lastCompleted = tools[toolIndex].lastCompleted;

    if (lastCompleted) {
      const lastDate = new Date(lastCompleted).toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();

      if (lastDate === yesterday) {
        tools[toolIndex].streak += 1;
      } else if (lastDate !== today) {
        tools[toolIndex].streak = 1;
      }
    } else {
      tools[toolIndex].streak = 1;
    }

    tools[toolIndex].lastCompleted = new Date().toISOString();

    const todayGoals = getTodaysGoalsForTool(toolId);
    const allCompleted = todayGoals.every(g => g.completed);

    if (allCompleted) {
      const daysSinceStart = Math.floor((Date.now() - new Date(tools[toolIndex].lastCompleted).getTime()) / (1000 * 60 * 60 * 24));
      if (daysSinceStart >= 3) {
        tools[toolIndex].currentLevel += 1;
      }
    }

    localStorage.setItem('bloomTools', JSON.stringify(tools));
  }

  // Update garden plant for this tool
  const newProgress = getTodayProgress(toolId);
  import('./gardenPlants').then(({ updatePlantProgress }) => {
    updatePlantProgress(toolId, newProgress.completed);
  });
}

export function getTodayProgress(toolId: string): { completed: number; total: number } {
  const todayGoals = getTodaysGoalsForTool(toolId);
  const completed = todayGoals.filter(g => g.completed).length;
  return { completed, total: todayGoals.length };
}
