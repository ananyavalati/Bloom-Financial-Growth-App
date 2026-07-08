import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Flame, ChevronRight } from 'lucide-react';
import { getUserTools, getTodayProgress, type Tool } from '../utils/toolSystem';
import { DecorativeFlower, DecorativeWateringCan, DecorativePottedPlant, BlobShape } from '../components/DecorativeFlower';

export default function ToolboxPage() {
  const navigate = useNavigate();
  const [tools, setTools] = useState<Tool[]>([]);
  const [progressData, setProgressData] = useState<{ [key: string]: { completed: number; total: number } }>({});

  useEffect(() => {
    const userTools = getUserTools();
    setTools(userTools);

    const progress: { [key: string]: { completed: number; total: number } } = {};

    userTools.forEach(tool => {
      progress[tool.id] = getTodayProgress(tool.id);
    });

    setProgressData(progress);
  }, []);

  const colorClasses: { [key: string]: any } = {
    emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-600', hover: 'hover:border-emerald-300' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-600', hover: 'hover:border-purple-300' },
    red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-600', hover: 'hover:border-red-300' },
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', hover: 'hover:border-blue-300' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-600', hover: 'hover:border-amber-300' },
    indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-600', hover: 'hover:border-indigo-300' },
    lime: { bg: 'bg-lime-50', border: 'border-lime-200', text: 'text-lime-600', hover: 'hover:border-lime-300' },
    green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-600', hover: 'hover:border-green-300' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-600', hover: 'hover:border-orange-300' },
    rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', hover: 'hover:border-rose-300' },
    teal: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-600', hover: 'hover:border-teal-300' }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-green-50 to-lime-100 relative overflow-hidden">
      <BlobShape className="absolute top-20 left-10 w-56 h-56 opacity-25" color="#fbbf24" />
      <BlobShape className="absolute bottom-10 right-10 w-64 h-64 opacity-30" color="#fb923c" />

      <DecorativeFlower className="absolute top-12 right-12 w-24 h-24 opacity-25" color="#10b981" />
      <DecorativeWateringCan className="absolute top-32 left-8 w-28 h-24 opacity-20" />
      <DecorativePottedPlant className="absolute bottom-20 right-16 w-24 h-28 opacity-25" />

      <div className="max-w-md mx-auto min-h-screen bg-gradient-to-b from-white/40 via-white/20 to-transparent p-6 relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate('/garden')}
            className="p-2 rounded-full hover:bg-white/60 transition-all shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="w-6 h-6 text-emerald-700" />
          </button>
          <h1 className="text-2xl font-bold text-emerald-900">Tool Box</h1>
        </div>

        <p className="text-emerald-800 mb-6 text-sm font-medium">
          Your personalized garden tools with daily lessons.
        </p>

        {tools.length === 0 ? (
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 text-center border-2 border-emerald-200 shadow-lg">
            <div className="text-5xl mb-4">🌱</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No tools yet
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Complete the quiz to get personalized tools based on your financial goals.
            </p>
            <button
              onClick={() => navigate('/quiz')}
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-6 py-3 rounded-2xl font-semibold transition-all shadow-lg"
            >
              Take Quiz
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {tools.map((tool) => {
              const colors = colorClasses[tool.color] || colorClasses.emerald;
              const progress = progressData[tool.id] || { completed: 0, total: 4 };

              return (
                <div
                  key={tool.id}
                  onClick={() => navigate(`/tool/${tool.id}`)}
                  className={`${colors.bg} border-2 ${colors.border} ${colors.hover} rounded-3xl p-5 cursor-pointer hover:shadow-xl transition-all transform hover:scale-[1.02] bg-opacity-80 backdrop-blur-sm`}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-5xl">
                      {tool.icon}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {tool.name}
                          </h3>
                          <p className="text-xs text-gray-600">{tool.financialGoal}</p>
                        </div>
                        <ChevronRight className={`w-5 h-5 ${colors.text}`} />
                      </div>

                      <p className="text-sm text-gray-700 mb-3">
                        {tool.description}
                      </p>

                      <div className="flex items-center gap-4 flex-wrap">
                        <div className="flex items-center gap-1">
                          <Flame className="w-4 h-4 text-orange-500" />
                          <span className="text-sm font-bold text-gray-900">{tool.streak}</span>
                          <span className="text-xs text-gray-600">day streak</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <span className="text-sm font-bold text-gray-900">
                            {progress.completed}/{progress.total}
                          </span>
                          <span className="text-xs text-gray-600">today</span>
                        </div>

                        <div className="flex items-center gap-1">
                          <span className={`text-sm font-bold ${colors.text}`}>
                            Level {tool.currentLevel}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-8 bg-gradient-to-r from-emerald-500 to-green-600 rounded-3xl p-6 text-white shadow-xl border-2 border-emerald-400">
          <h3 className="text-xl font-bold mb-2">🌱 How It Works</h3>
          <p className="text-emerald-50 text-sm leading-relaxed">
            Each tool has 3 beginner goals + 1 advanced challenge daily. Complete all 4 to maintain your streak and unlock the next day's lessons. Progress through levels as you grow!
          </p>
        </div>
      </div>
    </div>
  );
}
