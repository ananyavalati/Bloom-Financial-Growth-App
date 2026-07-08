import { useNavigate } from 'react-router';
import { Sprout, Sparkles } from 'lucide-react';
import { DecorativeFlower, DecorativeLeaf, DecorativeWateringCan, DecorativePottedPlant, BlobShape } from '../components/DecorativeFlower';

export default function LandingPage() {
  const navigate = useNavigate();

  const handleStartGrowing = () => {
    const userInitialized = localStorage.getItem('bloomUserInitialized');
    if (userInitialized === 'true') {
      navigate('/garden');
    } else {
      navigate('/quiz');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50 flex items-center justify-center p-4 relative overflow-hidden">
      <BlobShape className="absolute top-10 left-10 w-48 h-48 opacity-60" color="#fbbf24" />
      <BlobShape className="absolute bottom-20 right-10 w-64 h-64 opacity-50" color="#fb923c" />
      <BlobShape className="absolute top-40 right-20 w-40 h-40 opacity-40" color="#fde047" />

      <DecorativeFlower className="absolute top-12 left-12 w-24 h-24 opacity-40" color="#10b981" />
      <DecorativeFlower className="absolute bottom-24 right-16 w-28 h-28 opacity-30" color="#059669" />
      <DecorativeLeaf className="absolute top-32 right-12 w-16 h-20 opacity-50" color="#059669" />
      <DecorativeLeaf className="absolute bottom-40 left-16 w-20 h-24 opacity-40" color="#10b981" />

      <DecorativeWateringCan className="absolute top-20 right-24 w-32 h-28 opacity-30" />
      <DecorativePottedPlant className="absolute bottom-16 left-20 w-28 h-32 opacity-35" />

      <div className="w-full max-w-md mx-auto relative z-10">
        <div className="text-center space-y-6 py-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <Sprout className="w-20 h-20 text-emerald-600 relative z-10" strokeWidth={1.5} />
              <Sparkles className="w-7 h-7 text-amber-400 absolute -top-1 -right-1 animate-pulse z-10" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-7xl font-bold text-emerald-800 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              BLOOM
            </h1>
            <div className="flex items-center justify-center gap-2 text-emerald-700">
              <div className="w-8 h-px bg-emerald-400"></div>
              <span className="text-sm tracking-widest">✿</span>
              <div className="w-8 h-px bg-emerald-400"></div>
            </div>
          </div>

          <p className="text-xl text-emerald-700 font-medium italic px-4">
            Plant your goals. Watch them Bloom.
          </p>

          <p className="text-base text-gray-700 max-w-sm mx-auto px-6 leading-relaxed">
            Build financial confidence through small, achievable goals.
            Every goal you complete grows your personal garden.
          </p>

          <div className="pt-8">
            <button
              onClick={handleStartGrowing}
              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl w-full max-w-xs mx-auto relative overflow-hidden group"
            >
              <span className="relative z-10">Start Growing</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-12 px-4">
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-md border border-emerald-200 hover:border-emerald-300 transition-all">
              <div className="text-3xl mb-1">🌱</div>
              <div className="text-xs text-gray-700 font-medium">Learn & Grow</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-md border border-green-200 hover:border-green-300 transition-all">
              <div className="text-3xl mb-1">🌸</div>
              <div className="text-xs text-gray-700 font-medium">Complete Goals</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-md border border-emerald-200 hover:border-emerald-300 transition-all">
              <div className="text-3xl mb-1">🌺</div>
              <div className="text-xs text-gray-700 font-medium">Build Garden</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
