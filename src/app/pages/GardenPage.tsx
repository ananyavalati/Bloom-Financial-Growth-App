import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Sprout, Plus, Menu, Info } from 'lucide-react';
import { getUserTools, type Tool } from '../utils/toolSystem';
import { getGardenPlants, type GardenPlant, type PlantStage } from '../utils/gardenPlants';
import { DecorativeFlower, DecorativeLeaf, BlobShape } from '../components/DecorativeFlower';
import { SeedPlant, SproutPlant, BudPlant, FlowerPlant, GrassBlades, Soil } from '../components/RealisticPlants';
import PortfolioGarden from '../components/PortfolioGarden';

const flowerColors = ['pink', 'purple', 'red', 'yellow', 'orange'];

function getPlantComponent(stage: PlantStage, plant: GardenPlant, onClick: () => void) {
  const colorIndex = plant.toolId.length % flowerColors.length;
  const color = flowerColors[colorIndex];

  switch (stage) {
    case 'seed':
      return <SeedPlant className="h-full w-full cursor-pointer" onClick={onClick} />;
    case 'sprout':
      return <SproutPlant className="h-full w-full cursor-pointer" onClick={onClick} />;
    case 'bud':
      return <BudPlant className="h-full w-full cursor-pointer" onClick={onClick} />;
    case 'flower':
      return <FlowerPlant className="h-full w-full cursor-pointer" color={color} onClick={onClick} />;
  }
}

export default function GardenPage() {
  const navigate = useNavigate();
  const [plants, setPlants] = useState<GardenPlant[]>([]);
  const [tools, setTools] = useState<Tool[]>([]);
  const [bloomScore, setBloomScore] = useState(0);
  const [selectedPlant, setSelectedPlant] = useState<GardenPlant | null>(null);

  useEffect(() => {
    const userInitialized = localStorage.getItem('bloomUserInitialized');
    if (!userInitialized) {
      navigate('/');
      return;
    }

    const userTools = getUserTools();
    setTools(userTools);

    const gardenPlants = getGardenPlants();
    setPlants(gardenPlants);

    // Calculate bloom score from plants
    const score = gardenPlants.reduce((acc, plant) => {
      const stagePoints = { seed: 0, sprout: 25, bud: 50, flower: 100 };
      return acc + stagePoints[plant.stage];
    }, 0);
    setBloomScore(gardenPlants.length > 0 ? Math.round(score / gardenPlants.length) : 0);
  }, [navigate]);

  const flowerCount = plants.filter(p => p.stage === 'flower').length;

  const plantPositions = [
    { left: '15%', bottom: '25%', size: 'h-24' },
    { left: '35%', bottom: '30%', size: 'h-28' },
    { left: '55%', bottom: '20%', size: 'h-24' },
    { left: '75%', bottom: '35%', size: 'h-32' },
    { left: '25%', bottom: '50%', size: 'h-20' },
    { left: '65%', bottom: '55%', size: 'h-24' },
    { left: '45%', bottom: '60%', size: 'h-28' },
    { left: '85%', bottom: '65%', size: 'h-20' },
    { left: '10%', bottom: '45%', size: 'h-26' },
    { left: '50%', bottom: '40%', size: 'h-30' },
    { left: '80%', bottom: '50%', size: 'h-22' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-green-50 to-lime-100 relative overflow-hidden">
      <BlobShape className="absolute top-10 right-10 w-64 h-64 opacity-30" color="#fbbf24" />
      <BlobShape className="absolute bottom-20 left-10 w-56 h-56 opacity-25" color="#fb923c" />

      <DecorativeFlower className="absolute top-8 left-8 w-24 h-24 opacity-25" color="#059669" />
      <DecorativeFlower className="absolute bottom-16 right-12 w-20 h-20 opacity-20" color="#10b981" />
      <DecorativeLeaf className="absolute top-40 right-16 w-16 h-20 opacity-30" color="#059669" />
      <DecorativeLeaf className="absolute bottom-40 left-12 w-18 h-22 opacity-25" color="#10b981" />

      <div className="max-w-md mx-auto min-h-screen bg-gradient-to-b from-white/40 via-white/20 to-transparent relative z-10">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sprout className="w-8 h-8 text-emerald-600" />
              <span className="text-2xl font-bold text-emerald-900">My Garden</span>
            </div>
            <button
              onClick={() => navigate('/toolbox')}
              className="p-2 rounded-full hover:bg-white/60 transition-all shadow-sm hover:shadow-md"
            >
              <Menu className="w-6 h-6 text-emerald-700" />
            </button>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl p-6 border-2 border-emerald-100">
            <div className="grid grid-cols-3 gap-4 text-center mb-5">
              <div>
                <div className="text-4xl font-bold text-emerald-600">{flowerCount}</div>
                <div className="text-xs text-gray-600 mt-1 font-medium">Flowers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600">{bloomScore}</div>
                <div className="text-xs text-gray-600 mt-1 font-medium">Bloom Score</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-lime-600">{plants.length}</div>
                <div className="text-xs text-gray-600 mt-1 font-medium">Plants</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-5 text-white shadow-lg">
              <div className="text-xs opacity-90 mb-1 uppercase tracking-wide">Your Garden</div>
              <div className="text-base font-semibold mb-2">
                {plants.length > 0 ? `${plants.length} tools growing your financial future` : 'Start your garden by completing tasks'}
              </div>
              <p className="text-sm text-emerald-50">
                Each plant represents a financial tool. Complete daily tasks to watch them bloom! 🌸
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 rounded-3xl shadow-xl border-2 border-emerald-200 min-h-[400px] relative overflow-hidden">
            <div className="absolute top-8 left-8 opacity-40">
              <div className="text-4xl">☀️</div>
            </div>

            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl opacity-50"></div>
              <div className="absolute top-10 right-10 w-24 h-24 bg-white rounded-full blur-2xl opacity-40"></div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-b from-green-200/40 via-emerald-300/50 to-emerald-400/60 rounded-b-3xl">
              <GrassBlades className="absolute bottom-12 left-0 w-full opacity-60" />
              <GrassBlades className="absolute bottom-8 left-0 w-full opacity-40" />
              <GrassBlades className="absolute bottom-4 left-0 w-full opacity-50" />
            </div>

            <Soil className="absolute bottom-0 left-0 right-0 h-16" />

            <div className="absolute inset-0 px-4 pt-12">
              {plants.map((plant, index) => {
                const pos = plantPositions[index % plantPositions.length];
                return (
                  <div
                    key={plant.id}
                    className={`absolute ${pos.size} w-auto`}
                    style={{ left: pos.left, bottom: pos.bottom }}
                  >
                    {getPlantComponent(plant.stage, plant, () => setSelectedPlant(plant))}
                  </div>
                );
              })}

              <button
                onClick={() => navigate('/toolbox')}
                className="absolute bottom-8 right-8 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-110 border-2 border-white"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>

            <div className="absolute top-4 right-4">
              <button className="bg-white/80 backdrop-blur-sm text-emerald-700 px-3 py-1 rounded-full text-xs font-medium shadow-md flex items-center gap-1">
                <Info className="w-3 h-3" />
                Tap plants
              </button>
            </div>
          </div>

          {selectedPlant && (
            <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 border-2 border-emerald-200 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl">{selectedPlant.toolIcon}</span>
                    <h3 className="text-xl font-bold text-emerald-900">{selectedPlant.toolName}</h3>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
                      {selectedPlant.stage.charAt(0).toUpperCase() + selectedPlant.stage.slice(1)}
                    </span>
                    <span className="text-sm text-gray-600">
                      {selectedPlant.dailyProgress}/4 tasks today
                    </span>
                  </div>

                  <div className="bg-gray-200 rounded-full h-3 mb-4">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-green-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${(selectedPlant.dailyProgress / 4) * 100}%` }}
                    />
                  </div>

                  <p className="text-sm text-gray-700 mb-2">
                    <strong>Daily Progress:</strong> {selectedPlant.dailyProgress} / 4 tasks completed
                  </p>
                  <p className="text-xs text-emerald-600 font-medium">
                    {selectedPlant.stage === 'flower' ? '🌸 Fully bloomed!' : `🌱 Complete ${4 - selectedPlant.dailyProgress} more tasks to bloom!`}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPlant(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  ×
                </button>
              </div>
              <button
                onClick={() => navigate(`/tool/${selectedPlant.toolId}`)}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-3 rounded-2xl font-semibold transition-all shadow-lg"
              >
                Work on Tasks
              </button>
            </div>
          )}

          <PortfolioGarden />

          <button
            onClick={() => navigate('/toolbox')}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-4 rounded-2xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <Menu className="w-6 h-6" />
            View My Tools & Daily Tasks
          </button>
        </div>
      </div>
    </div>
  );
}
