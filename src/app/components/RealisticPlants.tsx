import { motion } from 'motion/react';

export function SeedPlant({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 60 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <ellipse cx="30" cy="75" rx="15" ry="3" fill="#8B7355" opacity="0.3" />
      <circle cx="30" cy="65" r="8" fill="#A0826D" />
      <circle cx="30" cy="65" r="6" fill="#8B7355" />
      <path d="M30 65 Q 28 62, 26 58" stroke="#059669" strokeWidth="1.5" fill="none" opacity="0.6" />
      <circle cx="26" cy="56" r="2" fill="#10b981" opacity="0.4" />
    </motion.svg>
  );
}

export function SproutPlant({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 80 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onClick}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      animate={{ rotate: [0, 2, -2, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="40" cy="95" rx="20" ry="4" fill="#8B7355" opacity="0.3" />
      <path d="M40 95 L40 50" stroke="#059669" strokeWidth="3" strokeLinecap="round" />

      <ellipse cx="32" cy="45" rx="8" ry="14" fill="#10b981" opacity="0.8" transform="rotate(-20 32 45)" />
      <path d="M32 45 Q 30 38, 32 32" stroke="#047857" strokeWidth="1" fill="none" />

      <ellipse cx="48" cy="50" rx="8" ry="14" fill="#10b981" opacity="0.8" transform="rotate(20 48 50)" />
      <path d="M48 50 Q 50 43, 48 37" stroke="#047857" strokeWidth="1" fill="none" />

      <ellipse cx="40" cy="40" rx="7" ry="12" fill="#34d399" opacity="0.9" />
      <path d="M40 40 Q 38 35, 40 30" stroke="#047857" strokeWidth="1" fill="none" />
    </motion.svg>
  );
}

export function BudPlant({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onClick}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      animate={{ rotate: [0, 1, -1, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="50" cy="115" rx="25" ry="4" fill="#8B7355" opacity="0.3" />
      <path d="M50 115 L50 40" stroke="#047857" strokeWidth="4" strokeLinecap="round" />

      <ellipse cx="38" cy="50" rx="10" ry="16" fill="#10b981" opacity="0.85" transform="rotate(-25 38 50)" />
      <path d="M38 50 Q 36 42, 38 35" stroke="#047857" strokeWidth="1.2" fill="none" />

      <ellipse cx="62" cy="55" rx="10" ry="16" fill="#10b981" opacity="0.85" transform="rotate(25 62 55)" />
      <path d="M62 55 Q 64 47, 62 40" stroke="#047857" strokeWidth="1.2" fill="none" />

      <ellipse cx="50" cy="35" rx="8" ry="12" fill="#fbbf24" opacity="0.6" />
      <ellipse cx="50" cy="32" rx="6" ry="10" fill="#fde047" opacity="0.7" />

      <path d="M45 32 Q 48 28, 50 25 Q 52 28, 55 32" fill="#fb923c" opacity="0.5" />
      <circle cx="50" cy="28" r="5" fill="#fb923c" opacity="0.4" />
    </motion.svg>
  );
}

export function FlowerPlant({ className = "", onClick, color = "pink" }: { className?: string; onClick?: () => void; color?: string }) {
  const petalColors = {
    pink: { main: "#ec4899", light: "#f9a8d4", center: "#fbbf24" },
    purple: { main: "#a855f7", light: "#d8b4fe", center: "#fbbf24" },
    red: { main: "#ef4444", light: "#fca5a5", center: "#fbbf24" },
    yellow: { main: "#fbbf24", light: "#fde047", center: "#fb923c" },
    orange: { main: "#f97316", light: "#fdba74", center: "#fbbf24" }
  };

  const colors = petalColors[color as keyof typeof petalColors] || petalColors.pink;

  return (
    <motion.svg
      className={className}
      viewBox="0 0 120 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onClick}
      whileHover={{ scale: 1.15, y: -8 }}
      whileTap={{ scale: 0.95 }}
      animate={{ rotate: [0, 1.5, -1.5, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="60" cy="135" rx="28" ry="4" fill="#8B7355" opacity="0.3" />

      <path d="M60 135 L60 50" stroke="#047857" strokeWidth="5" strokeLinecap="round" />

      <ellipse cx="42" cy="65" rx="12" ry="20" fill="#10b981" opacity="0.85" transform="rotate(-30 42 65)" />
      <path d="M42 65 Q 40 55, 42 48" stroke="#047857" strokeWidth="1.5" fill="none" />

      <ellipse cx="78" cy="70" rx="12" ry="20" fill="#10b981" opacity="0.85" transform="rotate(30 78 70)" />
      <path d="M78 70 Q 80 60, 78 53" stroke="#047857" strokeWidth="1.5" fill="none" />

      <ellipse cx="60" cy="30" rx="12" ry="18" fill={colors.light} opacity="0.9" />
      <ellipse cx="60" cy="50" rx="18" ry="12" fill={colors.light} opacity="0.9" />
      <ellipse cx="40" cy="40" rx="12" ry="18" fill={colors.main} opacity="0.85" transform="rotate(-45 40 40)" />
      <ellipse cx="80" cy="40" rx="12" ry="18" fill={colors.main} opacity="0.85" transform="rotate(45 80 40)" />
      <ellipse cx="45" cy="25" rx="10" ry="16" fill={colors.main} opacity="0.85" transform="rotate(-20 45 25)" />
      <ellipse cx="75" cy="25" rx="10" ry="16" fill={colors.main} opacity="0.85" transform="rotate(20 75 25)" />
      <ellipse cx="45" cy="55" rx="10" ry="16" fill={colors.light} opacity="0.85" transform="rotate(-70 45 55)" />
      <ellipse cx="75" cy="55" rx="10" ry="16" fill={colors.light} opacity="0.85" transform="rotate(70 75 55)" />

      <circle cx="60" cy="40" r="10" fill={colors.center} opacity="0.95" />
      <circle cx="60" cy="40" r="7" fill="#fde047" opacity="0.8" />

      <circle cx="56" cy="38" r="1.5" fill="#fff" opacity="0.6" />
      <circle cx="63" cy="39" r="1.5" fill="#fff" opacity="0.6" />
      <circle cx="58" cy="42" r="1" fill="#fff" opacity="0.6" />
    </motion.svg>
  );
}

export function GrassBlades({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 40 Q 5 20, 8 10 Q 10 5, 8 0" stroke="#10b981" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M15 40 Q 20 15, 23 8 Q 25 3, 23 0" stroke="#059669" strokeWidth="2.5" fill="none" opacity="0.5" />
      <path d="M30 40 Q 35 25, 38 12 Q 40 6, 38 0" stroke="#10b981" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M50 40 Q 55 18, 58 9 Q 60 4, 58 0" stroke="#047857" strokeWidth="2" fill="none" opacity="0.45" />
      <path d="M70 40 Q 75 22, 78 11 Q 80 5, 78 0" stroke="#10b981" strokeWidth="2.5" fill="none" opacity="0.5" />
      <path d="M90 40 Q 95 20, 98 10 Q 100 5, 98 0" stroke="#059669" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M110 40 Q 115 16, 118 8 Q 120 3, 118 0" stroke="#10b981" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M130 40 Q 135 24, 138 12 Q 140 6, 138 0" stroke="#047857" strokeWidth="2.5" fill="none" opacity="0.45" />
      <path d="M150 40 Q 155 19, 158 9 Q 160 4, 158 0" stroke="#10b981" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M170 40 Q 175 21, 178 11 Q 180 5, 178 0" stroke="#059669" strokeWidth="2.5" fill="none" opacity="0.5" />
      <path d="M190 40 Q 195 23, 198 12 Q 200 6, 198 0" stroke="#10b981" strokeWidth="2" fill="none" opacity="0.4" />
    </svg>
  );
}

export function Soil({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} bg-gradient-to-b from-amber-900/20 to-stone-800/30 rounded-b-3xl`}>
      <svg className="w-full h-full" viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="20" r="3" fill="#92400e" opacity="0.3" />
        <circle cx="120" cy="35" r="2.5" fill="#78350f" opacity="0.3" />
        <circle cx="200" cy="25" r="3.5" fill="#92400e" opacity="0.25" />
        <circle cx="280" cy="40" r="2" fill="#78350f" opacity="0.3" />
        <circle cx="350" cy="30" r="3" fill="#92400e" opacity="0.25" />
        <circle cx="90" cy="45" r="2" fill="#78350f" opacity="0.3" />
        <circle cx="250" cy="15" r="2.5" fill="#92400e" opacity="0.3" />
      </svg>
    </div>
  );
}
