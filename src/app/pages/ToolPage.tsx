import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, CheckCircle, Flame, Circle, Video, FileText, Target, Scissors, DollarSign, TrendingDown } from 'lucide-react';
import { initializeTools, getTodaysGoalsForTool, completeGoal, getTodayProgress, type Tool, type DailyGoal } from '../utils/toolSystem';
import { DecorativeFlower, DecorativeLeaf, BlobShape } from '../components/DecorativeFlower';

interface Subscription {
  id: number;
  name: string;
  cost: number;
  frequency: string;
  category: string;
  lastUsed: string;
}

export default function ToolPage() {
  const { toolId } = useParams<{ toolId: string }>();
  const navigate = useNavigate();
  const [tool, setTool] = useState<Tool | null>(null);
  const [todayGoals, setTodayGoals] = useState<DailyGoal[]>([]);
  const [todayProgress, setTodayProgress] = useState({ completed: 0, total: 0 });
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([
    { id: 1, name: "Spotify Premium", cost: 11.99, frequency: "monthly", category: "Music", lastUsed: "2 days ago" },
    { id: 2, name: "Netflix", cost: 15.49, frequency: "monthly", category: "Entertainment", lastUsed: "1 week ago" },
    { id: 3, name: "Amazon Prime", cost: 14.99, frequency: "monthly", category: "Shopping", lastUsed: "Yesterday" },
    { id: 4, name: "DoorDash DashPass", cost: 9.99, frequency: "monthly", category: "Food", lastUsed: "3 weeks ago" }
  ]);

  useEffect(() => {
    if (!toolId) return;

    const tools = initializeTools();
    const foundTool = tools.find(t => t.id === toolId);
    setTool(foundTool || null);

    const goals = getTodaysGoalsForTool(toolId);
    setTodayGoals(goals);

    const progress = getTodayProgress(toolId);
    setTodayProgress(progress);
  }, [toolId]);

  const handleCompleteGoal = (goalId: string) => {
    if (!toolId) return;

    completeGoal(goalId, toolId);

    // Update garden plant
    const newProgress = getTodayProgress(toolId);
    import('../utils/gardenPlants').then(({ updatePlantProgress }) => {
      updatePlantProgress(toolId, newProgress.completed);
    });

    const tools = initializeTools();
    const updatedTool = tools.find(t => t.id === toolId);
    setTool(updatedTool || null);

    const goals = getTodaysGoalsForTool(toolId);
    setTodayGoals(goals);

    const progress = getTodayProgress(toolId);
    setTodayProgress(progress);
  };

  if (!tool) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-green-50 to-lime-100 flex items-center justify-center">
        <p className="text-gray-600">Tool not found</p>
      </div>
    );
  }

  const colorClasses: { [key: string]: any } = {
    emerald: { bg: 'from-emerald-500 to-green-600', light: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-600', checkBg: 'bg-emerald-500' },
    purple: { bg: 'from-purple-500 to-violet-600', light: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600', checkBg: 'bg-purple-500' },
    red: { bg: 'from-red-500 to-rose-600', light: 'bg-red-50', border: 'border-red-200', text: 'text-red-600', checkBg: 'bg-red-500' },
    blue: { bg: 'from-blue-500 to-cyan-600', light: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', checkBg: 'bg-blue-500' },
    amber: { bg: 'from-amber-500 to-orange-600', light: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-600', checkBg: 'bg-amber-500' },
    indigo: { bg: 'from-indigo-500 to-blue-600', light: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', checkBg: 'bg-indigo-500' },
    lime: { bg: 'from-lime-500 to-green-600', light: 'bg-lime-50', border: 'border-lime-200', text: 'text-lime-600', checkBg: 'bg-lime-500' },
    green: { bg: 'from-green-500 to-emerald-600', light: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', checkBg: 'bg-green-500' },
    orange: { bg: 'from-orange-500 to-amber-600', light: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600', checkBg: 'bg-orange-500' },
    rose: { bg: 'from-rose-500 to-pink-600', light: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', checkBg: 'bg-rose-500' },
    teal: { bg: 'from-teal-500 to-cyan-600', light: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-600', checkBg: 'bg-teal-500' }
  };

  const colors = colorClasses[tool.color] || colorClasses.emerald;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'article': return <FileText className="w-5 h-5" />;
      case 'action': return <Target className="w-5 h-5" />;
      default: return null;
    }
  };

  const beginnerGoals = todayGoals.filter(g => g.difficulty === 'beginner');
  const advancedGoals = todayGoals.filter(g => g.difficulty === 'advanced');
  const totalSubscriptionCost = subscriptions.reduce((sum, sub) => sum + sub.cost, 0);

  const handleCancelSubscription = (subId: number) => {
    setSubscriptions(subscriptions.filter(s => s.id !== subId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-green-50 to-lime-100 relative overflow-hidden">
      <BlobShape className="absolute top-16 right-8 w-56 h-56 opacity-30" color="#fbbf24" />
      <BlobShape className="absolute bottom-24 left-8 w-48 h-48 opacity-25" color="#fb923c" />

      <DecorativeFlower className="absolute top-12 left-12 w-20 h-20 opacity-25" color="#10b981" />
      <DecorativeLeaf className="absolute bottom-32 right-16 w-16 h-20 opacity-30" color="#059669" />

      <div className="max-w-4xl mx-auto min-h-screen bg-gradient-to-b from-white/40 via-white/20 to-transparent p-6 relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate('/toolbox')}
            className="p-2 rounded-full hover:bg-white/60 transition-all shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="w-6 h-6 text-emerald-700" />
          </button>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{tool.icon}</span>
            <div>
              <h1 className="text-2xl font-bold text-emerald-900">{tool.name}</h1>
              <p className="text-sm text-emerald-700">{tool.financialGoal}</p>
            </div>
          </div>
        </div>

        <div className={`bg-gradient-to-r ${colors.bg} rounded-2xl p-6 text-white shadow-lg mb-6 border-2 border-white/20`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90 mb-1">Your Streak</p>
              <div className="flex items-center gap-2">
                <Flame className="w-8 h-8" />
                <span className="text-4xl font-bold">{tool.streak}</span>
                <span className="text-lg">days</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm opacity-90 mb-1">Today's Progress</p>
              <div className="text-3xl font-bold">
                {todayProgress.completed}/{todayProgress.total}
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90 mb-1">Level</p>
              <div className="text-3xl font-bold">
                {tool.currentLevel}
              </div>
            </div>
          </div>
          <p className="text-sm text-white/90">{tool.description}</p>
        </div>

        <div className="space-y-6">
          {/* Today's Beginner Goals */}
          <div>
            <div className="bg-white/90 backdrop-blur-md rounded-t-2xl p-4 border-2 border-b-0 border-emerald-200">
              <h2 className="text-xl font-bold text-emerald-900">Today's Goals (Beginner)</h2>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-b-2xl p-5 border-2 border-emerald-200 space-y-3">
              {beginnerGoals.length > 0 ? (
                beginnerGoals.map((goal, index) => (
                  <div
                    key={goal.id}
                    className={`bg-white rounded-2xl p-5 border-2 ${colors.border} hover:shadow-md transition-all ${goal.completed ? 'opacity-70' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {goal.completed ? (
                          <CheckCircle className={`w-7 h-7 ${colors.text}`} />
                        ) : (
                          <button
                            onClick={() => handleCompleteGoal(goal.id)}
                            className="hover:scale-110 transition-transform"
                          >
                            <Circle className="w-7 h-7 text-gray-300 hover:text-gray-400" />
                          </button>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`${colors.text} font-bold`}>#{index + 1}</span>
                          <div className={`flex items-center gap-1 text-xs ${colors.text} bg-white px-2 py-1 rounded-full border ${colors.border}`}>
                            {getTypeIcon(goal.type)}
                            <span className="capitalize">{goal.type}</span>
                          </div>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {goal.goal}
                        </h3>

                        <div className={`text-sm ${colors.text} bg-opacity-20 ${colors.light} px-3 py-2 rounded-lg inline-block font-medium`}>
                          🌸 Reward: {goal.bloomReward}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-center py-8">No beginner goals for today</p>
              )}
            </div>
          </div>

          {/* Today's Advanced Goal */}
          {advancedGoals.length > 0 && (
            <div>
              <div className="bg-white/90 backdrop-blur-md rounded-t-2xl p-4 border-2 border-b-0 border-purple-200">
                <h2 className="text-xl font-bold text-purple-900">Today's Challenge (Advanced)</h2>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-b-2xl p-5 border-2 border-purple-200">
                {advancedGoals.map((goal) => (
                  <div
                    key={goal.id}
                    className={`bg-white rounded-2xl p-5 border-2 border-purple-200 hover:shadow-md transition-all ${goal.completed ? 'opacity-70' : ''}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {goal.completed ? (
                          <CheckCircle className="w-7 h-7 text-purple-600" />
                        ) : (
                          <button
                            onClick={() => handleCompleteGoal(goal.id)}
                            className="hover:scale-110 transition-transform"
                          >
                            <Circle className="w-7 h-7 text-gray-300 hover:text-gray-400" />
                          </button>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-purple-600 font-bold">⭐ ADVANCED</span>
                          <div className="flex items-center gap-1 text-xs text-purple-600 bg-white px-2 py-1 rounded-full border border-purple-200">
                            {getTypeIcon(goal.type)}
                            <span className="capitalize">{goal.type}</span>
                          </div>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {goal.goal}
                        </h3>

                        <div className="text-sm text-purple-600 bg-purple-50 px-3 py-2 rounded-lg inline-block font-medium">
                          🏆 Reward: {goal.bloomReward}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Subscriptions Section - Only for Pruning Shears */}
        {toolId === 'pruning-shears' && (
          <div className="mt-6">
            <div className="bg-white/90 backdrop-blur-md rounded-t-2xl p-4 border-2 border-b-0 border-red-200">
              <h2 className="text-xl font-bold text-red-900">Your Subscriptions</h2>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-b-2xl p-5 border-2 border-red-200 space-y-4">
              <div className="bg-white rounded-2xl p-5 border-2 border-red-100 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900">
                      ${totalSubscriptionCost.toFixed(2)}
                    </h3>
                    <p className="text-sm text-gray-600 font-medium">Monthly spending</p>
                  </div>
                  <div className="p-3 bg-red-100 rounded-xl shadow-sm">
                    <DollarSign className="w-7 h-7 text-red-600" />
                  </div>
                </div>

                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                  <p className="text-sm text-red-900">
                    <TrendingDown className="w-4 h-4 inline mr-1" />
                    Cutting <strong>one subscription</strong> helps your Savings Flower bloom faster!
                  </p>
                </div>
              </div>

              {subscriptions.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all border-2 border-red-100"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-900 mb-1">
                        {sub.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        Last used: {sub.lastUsed}
                      </p>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-2xl font-bold text-gray-900">
                          ${sub.cost}
                        </span>
                        <span className="text-sm text-gray-500">per {sub.frequency}</span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-medium">
                          {sub.category}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCancelSubscription(sub.id)}
                      className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-2 ml-2 shadow-sm hover:shadow-md"
                    >
                      <Scissors className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                </div>
              ))}

              {subscriptions.length === 0 && (
                <div className="bg-emerald-50 rounded-2xl p-8 text-center border-2 border-emerald-200 shadow-lg">
                  <div className="text-6xl mb-3">🌸</div>
                  <h3 className="text-xl font-semibold text-emerald-900 mb-2">
                    All Clear!
                  </h3>
                  <p className="text-emerald-700 text-sm">
                    You've removed all tracked subscriptions. Your garden is growing!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 bg-gradient-to-r from-emerald-500 to-green-600 rounded-3xl p-6 text-white shadow-xl border-2 border-emerald-400">
          <h3 className="text-xl font-bold mb-2">💚 Daily Progress</h3>
          <p className="text-emerald-50 text-sm leading-relaxed">
            Complete all 4 goals today to maintain your streak and unlock tomorrow's lessons. Each day brings new challenges as you progress through levels!
          </p>
        </div>
      </div>
    </div>
  );
}
