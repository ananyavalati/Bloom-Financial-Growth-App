import { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { getUserTools, getTodayProgress } from '../utils/toolSystem';
import { getTotalFlowers, getGardenScore } from '../utils/gardenPlants';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hi! I'm your Bloom financial advisor 🌱 I can help you with budgeting, saving, investing, and growing your garden. What would you like to know?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = { role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate AI typing
    setIsTyping(true);
    setTimeout(() => {
      // Mock response based on user input
      let response = getMockResponse(inputValue);

      const assistantMessage: Message = { role: 'assistant', content: response };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getMockResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    // Get user context
    const tools = getUserTools();
    const flowers = getTotalFlowers();
    const score = getGardenScore();

    if (lowerInput.includes('bloom') || lowerInput.includes('plant') || lowerInput.includes('garden')) {
      return `Great question! 🌸 I can see you have ${flowers} flowers blooming and a garden score of ${score}. Each plant represents a financial tool - complete daily tasks to help them grow! Which tool would you like to focus on?`;
    }

    if (lowerInput.includes('save') || lowerInput.includes('saving')) {
      return `Saving is like watering your garden! 💧 Start small - even $1 a day adds up to $365 a year. I see you have the Fertilizer tool (Saving Money). Have you completed today's tasks? They'll teach you practical saving strategies!`;
    }

    if (lowerInput.includes('invest') || lowerInput.includes('stock')) {
      return `Investing is like planting seeds for the future! 🌱 For beginners, I recommend starting with index funds or ETFs - they're like planting a whole garden instead of one seed. Check out your Shovel tool for investing lessons!`;
    }

    if (lowerInput.includes('subscription') || lowerInput.includes('cancel')) {
      return `Subscriptions are like weeds in your financial garden! ✂️ Use your Pruning Shears tool to review and cancel unused ones. Even cutting one $10/month subscription saves you $120/year - that's 120 flowers in your garden!`;
    }

    if (lowerInput.includes('budget') || lowerInput.includes('money') || lowerInput.includes('spend')) {
      return `Budgeting is organizing your garden! 🍂 Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings. Your Rake tool has great budgeting lessons. Want help creating your first budget?`;
    }

    if (lowerInput.includes('streak') || lowerInput.includes('level')) {
      const toolCount = tools.length;
      return `You're doing great! 🔥 You have ${toolCount} tools active. Complete all 4 daily tasks for each tool to maintain your streak and level up. Consistency is key - small steps every day lead to big results!`;
    }

    if (lowerInput.includes('start') || lowerInput.includes('begin') || lowerInput.includes('help')) {
      return `Let's start your financial journey! 🌟 I recommend:\n\n1. Complete 1-2 daily tasks today\n2. Focus on your highest-priority tool\n3. Track one expense today\n\nWhat's your biggest financial challenge right now?`;
    }

    // Default response
    return `That's a great question! 🌱 I'm here to help with:\n\n• Saving & budgeting tips\n• Investment basics\n• Understanding your garden progress\n• Daily task guidance\n• Financial education\n\nWhat would you like to learn more about?`;
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all transform hover:scale-110 z-50 group"
          aria-label="Open chat"
        >
          <MessageCircle className="w-7 h-7" />
          <div className="absolute -top-1 -right-1 bg-amber-400 text-amber-900 text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            <Sparkles className="w-3 h-3" />
          </div>
        </button>
      )}

      {/* Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-3xl shadow-2xl z-50 flex flex-col border-2 border-emerald-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-500 to-green-600 text-white p-4 flex items-center justify-between rounded-t-3xl">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Bloom Advisor</h3>
                <p className="text-xs text-emerald-50">Powered by Claude AI</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-2 rounded-full transition-all"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-emerald-50/30 to-white">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white'
                      : 'bg-white border-2 border-emerald-200 text-gray-900'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-emerald-200 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t-2 border-emerald-200 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about budgeting, saving, investing..."
                className="flex-1 px-4 py-3 rounded-2xl border-2 border-emerald-200 focus:border-emerald-400 outline-none text-sm"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 disabled:from-gray-300 disabled:to-gray-400 text-white p-3 rounded-2xl transition-all disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              💡 Try asking: "How do I save money?" or "Why isn't my plant blooming?"
            </p>
          </div>
        </div>
      )}
    </>
  );
}
