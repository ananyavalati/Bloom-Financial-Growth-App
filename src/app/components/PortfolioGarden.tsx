import { useState } from 'react';
import { Sparkles, TrendingUp, Shield, Sprout } from 'lucide-react';

type RiskLevel = 'low' | 'medium' | 'high';
type Timeline = '1year' | '5years' | '10plus';
type Goal = 'emergency' | 'first' | 'longterm';

interface PortfolioAllocation {
  stocks: number;
  bonds: number;
  cash: number;
  name: string;
  explanation: string;
}

export default function PortfolioGarden() {
  const [risk, setRisk] = useState<RiskLevel>('medium');
  const [timeline, setTimeline] = useState<Timeline>('5years');
  const [goal, setGoal] = useState<Goal>('first');

  const calculatePortfolio = (): PortfolioAllocation => {
    // Portfolio logic based on selections
    let stocks = 60;
    let bonds = 30;
    let cash = 10;

    // Adjust for risk
    if (risk === 'low') {
      stocks -= 20;
      bonds += 10;
      cash += 10;
    } else if (risk === 'high') {
      stocks += 15;
      bonds -= 10;
      cash -= 5;
    }

    // Adjust for timeline
    if (timeline === '1year') {
      stocks -= 20;
      bonds += 10;
      cash += 10;
    } else if (timeline === '10plus') {
      stocks += 10;
      bonds -= 5;
      cash -= 5;
    }

    // Adjust for goal
    if (goal === 'emergency') {
      stocks -= 30;
      bonds += 15;
      cash += 15;
    } else if (goal === 'longterm') {
      stocks += 10;
      bonds -= 5;
      cash -= 5;
    }

    // Ensure percentages are valid
    stocks = Math.max(0, Math.min(90, stocks));
    bonds = Math.max(0, Math.min(60, bonds));
    cash = Math.max(0, Math.min(40, cash));

    // Normalize to 100%
    const total = stocks + bonds + cash;
    stocks = Math.round((stocks / total) * 100);
    bonds = Math.round((bonds / total) * 100);
    cash = 100 - stocks - bonds;

    // Generate name
    let name = 'Balanced Bloom Portfolio';
    if (stocks >= 75) name = 'Growth Bloom Portfolio';
    if (stocks <= 40) name = 'Conservative Bloom Portfolio';
    if (cash >= 30) name = 'Safety-First Bloom Portfolio';

    // Generate explanation
    const riskText = risk === 'low' ? 'lower risk comfort' : risk === 'high' ? 'higher risk comfort' : 'moderate risk comfort';
    const timelineText = timeline === '1year' ? 'short timeline' : timeline === '10plus' ? 'long timeline' : 'medium timeline';
    const goalText = goal === 'emergency' ? 'safety-focused goal' : goal === 'longterm' ? 'growth-focused goal' : 'balanced goal';

    const explanation = `Because your ${timelineText} and ${riskText} align with a ${goalText}, Bloom suggests a ${name.toLowerCase()} that balances growth potential with stability.`;

    return { stocks, bonds, cash, name, explanation };
  };

  const portfolio = calculatePortfolio();

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 border-2 border-emerald-100">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-gradient-to-br from-emerald-400 to-green-500 p-2 rounded-xl">
          <TrendingUp className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-emerald-900">Portfolio Garden</h2>
          <p className="text-sm text-gray-600">Learn how your money can grow through a beginner-friendly mock portfolio</p>
        </div>
      </div>

      {/* Selection Controls */}
      <div className="mt-6 space-y-4">
        {/* Risk Comfort */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">Risk Comfort</label>
          <div className="flex gap-2">
            <button
              onClick={() => setRisk('low')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                risk === 'low'
                  ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              🛡️ Low
            </button>
            <button
              onClick={() => setRisk('medium')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                risk === 'medium'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-white shadow-lg shadow-amber-200 scale-105'
                  : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
              }`}
            >
              ⚖️ Medium
            </button>
            <button
              onClick={() => setRisk('high')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                risk === 'high'
                  ? 'bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-lg shadow-orange-200 scale-105'
                  : 'bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200'
              }`}
            >
              🚀 High
            </button>
          </div>
        </div>

        {/* Timeline */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">Timeline</label>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeline('1year')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                timeline === '1year'
                  ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              📅 1 Year
            </button>
            <button
              onClick={() => setTimeline('5years')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                timeline === '5years'
                  ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              🗓️ 5 Years
            </button>
            <button
              onClick={() => setTimeline('10plus')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                timeline === '10plus'
                  ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              ⏳ 10+ Years
            </button>
          </div>
        </div>

        {/* Goal */}
        <div>
          <label className="text-sm font-semibold text-gray-700 mb-2 block">Goal</label>
          <div className="flex gap-2">
            <button
              onClick={() => setGoal('emergency')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                goal === 'emergency'
                  ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              🏥 Emergency Fund
            </button>
            <button
              onClick={() => setGoal('first')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                goal === 'first'
                  ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              🌱 First Investment
            </button>
            <button
              onClick={() => setGoal('longterm')}
              className={`flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${
                goal === 'longterm'
                  ? 'bg-gradient-to-r from-emerald-400 to-green-500 text-white shadow-lg shadow-emerald-200 scale-105'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              🎯 Long-Term Wealth
            </button>
          </div>
        </div>
      </div>

      {/* Result Card */}
      <div className="mt-6 bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl p-5 border-2 border-emerald-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-emerald-900">{portfolio.name}</h3>
          <Sparkles className="w-5 h-5 text-amber-500" />
        </div>

        {/* Allocation Numbers */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white rounded-xl p-3 text-center shadow-sm border border-emerald-100">
            <div className="text-3xl mb-1">🌸</div>
            <div className="text-xs text-gray-600 mb-1">Stocks</div>
            <div className="text-2xl font-bold text-emerald-600">{portfolio.stocks}%</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm border border-amber-100">
            <div className="text-3xl mb-1">🍃</div>
            <div className="text-xs text-gray-600 mb-1">Bonds</div>
            <div className="text-2xl font-bold text-amber-600">{portfolio.bonds}%</div>
          </div>
          <div className="bg-white rounded-xl p-3 text-center shadow-sm border border-rose-100">
            <div className="text-3xl mb-1">🌰</div>
            <div className="text-xs text-gray-600 mb-1">Cash</div>
            <div className="text-2xl font-bold text-rose-600">{portfolio.cash}%</div>
          </div>
        </div>

        {/* Visual Bar Chart */}
        <div className="h-4 flex rounded-full overflow-hidden shadow-inner mb-4">
          <div
            className="bg-gradient-to-r from-emerald-400 to-green-500 transition-all duration-500"
            style={{ width: `${portfolio.stocks}%` }}
          />
          <div
            className="bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500"
            style={{ width: `${portfolio.bonds}%` }}
          />
          <div
            className="bg-gradient-to-r from-rose-400 to-pink-500 transition-all duration-500"
            style={{ width: `${portfolio.cash}%` }}
          />
        </div>

        {/* Mini Garden Visualization */}
        <div className="bg-gradient-to-b from-sky-100 to-emerald-100 rounded-xl p-4 mb-4 relative overflow-hidden border border-emerald-200">
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-b from-green-200/40 to-emerald-300/50 rounded-b-xl" />
          <div className="relative flex items-end justify-center gap-2 h-20">
            {/* Stocks = Flowers */}
            {Array.from({ length: Math.floor(portfolio.stocks / 20) }).map((_, i) => (
              <div key={`flower-${i}`} className="text-3xl animate-pulse" style={{ animationDelay: `${i * 200}ms` }}>
                🌸
              </div>
            ))}
            {/* Bonds = Leaves */}
            {Array.from({ length: Math.floor(portfolio.bonds / 20) }).map((_, i) => (
              <div key={`leaf-${i}`} className="text-3xl" style={{ opacity: 0.8 }}>
                🍃
              </div>
            ))}
            {/* Cash = Seeds */}
            {Array.from({ length: Math.floor(portfolio.cash / 10) }).map((_, i) => (
              <div key={`seed-${i}`} className="text-2xl" style={{ opacity: 0.9 }}>
                🌰
              </div>
            ))}
          </div>
          <div className="text-center mt-2 text-xs text-emerald-700 font-medium">Your Portfolio Garden Mix</div>
        </div>

        {/* AI Guide Message */}
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-emerald-400">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="bg-emerald-100 rounded-full p-2">
                <Sprout className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-emerald-700 mb-1">Garden Guide</div>
              <p className="text-sm text-gray-700 leading-relaxed">
                {portfolio.explanation}
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-gray-500 text-center mt-4 italic">
          Educational mock portfolio only. Not financial advice.
        </p>
      </div>

      {/* Learning Tip */}
      <div className="mt-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-4 border border-amber-200">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-amber-900 mb-1">💡 Bloom Tip</p>
            <p className="text-xs text-amber-800 leading-relaxed">
              Just like your garden grows over time, investments work best when given time to bloom. Try different combinations above to see how your choices change your portfolio mix!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
