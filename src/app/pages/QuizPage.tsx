import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sprout, ArrowRight, ArrowLeft, Plus, X } from 'lucide-react';
import { DecorativeFlower, DecorativeLeaf, BlobShape } from '../components/DecorativeFlower';

const questions = [
  {
    id: 1,
    question: "What are your biggest financial goals? (Select all that apply)",
    options: [
      "Saving money",
      "Learning to invest",
      "Managing subscriptions",
      "Budgeting better",
      "Building career confidence"
    ],
    multiSelect: true
  },
  {
    id: 2,
    question: "What do you struggle with most?",
    options: [
      "Impulse spending",
      "Too many subscriptions",
      "Eating out too often",
      "Not knowing where money goes",
      "Fear of investing"
    ]
  },
  {
    id: 3,
    question: "What best describes your current money situation?",
    options: [
      "I don't track my money at all",
      "I sometimes check my balance but don't budget",
      "I loosely budget but often go off track",
      "I have a budget and mostly follow it",
      "I actively track and optimize my spending"
    ]
  },
  {
    id: 4,
    question: "Which tool would help you most right now?",
    options: [
      "Teach me money basics",
      "Help me start a goal",
      "Help me grow faster",
      "Help me cut spending",
      "Help me stay consistent",
      "Help me invest"
    ]
  },
  {
    id: 5,
    question: "What subscriptions do you currently have?",
    type: "manual-input",
    placeholder: "Add your subscriptions..."
  },
  {
    id: 6,
    question: "How do you like learning?",
    options: [
      "Short videos",
      "Quick articles",
      "Interactive quizzes",
      "Real examples",
      "Step-by-step guides"
    ]
  },
  {
    id: 7,
    question: "How much can you save monthly?",
    options: [
      "$25",
      "$50",
      "$100",
      "$200+",
      "Not sure yet"
    ]
  }
];

interface ManualSubscription {
  name: string;
  cost: string;
}

export default function QuizPage() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [multiSelectAnswers, setMultiSelectAnswers] = useState<string[]>([]);
  const [manualSubscriptions, setManualSubscriptions] = useState<ManualSubscription[]>([]);
  const [subName, setSubName] = useState('');
  const [subCost, setSubCost] = useState('');

  const currentQ = questions[currentQuestion];
  const isMultiSelect = currentQ.multiSelect;
  const isManualInput = currentQ.type === 'manual-input';

  const handleAnswer = (answer: string) => {
    if (isMultiSelect) {
      if (multiSelectAnswers.includes(answer)) {
        setMultiSelectAnswers(multiSelectAnswers.filter(a => a !== answer));
      } else {
        setMultiSelectAnswers([...multiSelectAnswers, answer]);
      }
    } else {
      const newAnswers = [...answers, answer];
      setAnswers(newAnswers);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setMultiSelectAnswers([]);
      } else {
        localStorage.setItem('bloomQuizAnswers', JSON.stringify(newAnswers));
        localStorage.setItem('bloomUserInitialized', 'true');
        navigate('/garden');
      }
    }
  };

  const handleMultiSelectNext = () => {
    const newAnswers = [...answers, multiSelectAnswers.join(', ')];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setMultiSelectAnswers([]);
    } else {
      localStorage.setItem('bloomQuizAnswers', JSON.stringify(newAnswers));
      localStorage.setItem('bloomUserInitialized', 'true');
      navigate('/garden');
    }
  };

  const handleAddSubscription = () => {
    if (subName.trim() && subCost.trim()) {
      setManualSubscriptions([...manualSubscriptions, { name: subName, cost: subCost }]);
      setSubName('');
      setSubCost('');
    }
  };

  const handleRemoveSubscription = (index: number) => {
    setManualSubscriptions(manualSubscriptions.filter((_, i) => i !== index));
  };

  const handleManualInputNext = () => {
    const subsData = JSON.stringify(manualSubscriptions);
    const newAnswers = [...answers, subsData];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setManualSubscriptions([]);
    } else {
      localStorage.setItem('bloomQuizAnswers', JSON.stringify(newAnswers));
      localStorage.setItem('bloomUserInitialized', 'true');
      navigate('/garden');
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
      setMultiSelectAnswers([]);
      setManualSubscriptions([]);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50 flex items-center justify-center p-4 relative overflow-hidden">
      <BlobShape className="absolute top-20 right-10 w-56 h-56 opacity-40" color="#fbbf24" />
      <BlobShape className="absolute bottom-10 left-10 w-48 h-48 opacity-30" color="#fb923c" />

      <DecorativeFlower className="absolute top-16 left-16 w-20 h-20 opacity-30" color="#10b981" />
      <DecorativeLeaf className="absolute bottom-32 right-20 w-16 h-20 opacity-40" color="#059669" />

      <div className="w-full max-w-md mx-auto py-8 relative z-10">
        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-2">
            <Sprout className="w-7 h-7 text-emerald-600" />
            <span className="text-xl font-bold text-emerald-900">Bloom</span>
          </div>
          <div className="text-sm text-emerald-700 font-medium">
            {currentQuestion + 1} of {questions.length}
          </div>
        </div>

        <div className="w-full bg-emerald-200/50 rounded-full h-2 mb-8 shadow-inner">
          <div
            className="bg-gradient-to-r from-emerald-500 to-green-600 h-2 rounded-full transition-all duration-500 shadow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-8 border-2 border-emerald-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 leading-snug">
            {currentQ.question}
          </h2>

          {isManualInput ? (
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Subscription name"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  className="flex-1 p-3 rounded-xl border-2 border-emerald-100 focus:border-emerald-400 outline-none"
                />
                <input
                  type="text"
                  placeholder="Cost"
                  value={subCost}
                  onChange={(e) => setSubCost(e.target.value)}
                  className="w-24 p-3 rounded-xl border-2 border-emerald-100 focus:border-emerald-400 outline-none"
                />
                <button
                  onClick={handleAddSubscription}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-xl transition-all"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {manualSubscriptions.length > 0 && (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {manualSubscriptions.map((sub, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200"
                    >
                      <div className="flex-1">
                        <span className="font-medium text-gray-900">{sub.name}</span>
                        <span className="text-gray-600 ml-2">${sub.cost}</span>
                      </div>
                      <button
                        onClick={() => handleRemoveSubscription(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={handleManualInputNext}
                className="mt-4 w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white py-3 rounded-2xl font-semibold transition-all shadow-lg"
              >
                Continue
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {currentQ.options?.map((option, index) => {
                  const isSelected = isMultiSelect && multiSelectAnswers.includes(option);
                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(option)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all group ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-50 shadow-md'
                          : 'border-emerald-100 bg-white hover:border-emerald-400 hover:bg-emerald-50/50 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base text-gray-700 group-hover:text-emerald-900">
                          {option}
                        </span>
                        {isMultiSelect ? (
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                            isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-emerald-300'
                          }`}>
                            {isSelected && <span className="text-white text-xs">✓</span>}
                          </div>
                        ) : (
                          <ArrowRight className="w-5 h-5 text-emerald-300 group-hover:text-emerald-600 opacity-0 group-hover:opacity-100 transition-all" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {isMultiSelect && (
                <button
                  onClick={handleMultiSelectNext}
                  disabled={multiSelectAnswers.length === 0}
                  className="mt-6 w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-3 rounded-2xl font-semibold transition-all shadow-lg disabled:shadow-none"
                >
                  Continue
                </button>
              )}
            </>
          )}

          {currentQuestion > 0 && (
            <button
              onClick={handleBack}
              className="mt-6 flex items-center gap-2 text-emerald-600 hover:text-emerald-800 transition-colors text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
