export function DecorativeFlower({ className = "", color = "#10b981" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="8" fill={color} opacity="0.3" />
      <ellipse cx="50" cy="30" rx="8" ry="15" fill={color} opacity="0.2" />
      <ellipse cx="70" cy="50" rx="15" ry="8" fill={color} opacity="0.2" />
      <ellipse cx="50" cy="70" rx="8" ry="15" fill={color} opacity="0.2" />
      <ellipse cx="30" cy="50" rx="15" ry="8" fill={color} opacity="0.2" />
      <ellipse cx="35" cy="35" rx="10" ry="12" fill={color} opacity="0.15" transform="rotate(-45 35 35)" />
      <ellipse cx="65" cy="35" rx="10" ry="12" fill={color} opacity="0.15" transform="rotate(45 65 35)" />
      <ellipse cx="65" cy="65" rx="10" ry="12" fill={color} opacity="0.15" transform="rotate(135 65 65)" />
      <ellipse cx="35" cy="65" rx="10" ry="12" fill={color} opacity="0.15" transform="rotate(-135 35 65)" />
      <circle cx="50" cy="50" r="5" fill={color} opacity="0.6" />
    </svg>
  );
}

export function DecorativeLeaf({ className = "", color = "#059669" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M40 10 Q 60 30, 65 50 Q 60 70, 40 90 Q 20 70, 15 50 Q 20 30, 40 10 Z"
        fill={color}
        opacity="0.2"
      />
      <path
        d="M40 10 L40 90"
        stroke={color}
        strokeWidth="1"
        opacity="0.3"
      />
      <path
        d="M40 30 Q 50 35, 55 45"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.3"
      />
      <path
        d="M40 50 Q 50 52, 58 60"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.3"
      />
      <path
        d="M40 70 Q 50 72, 55 78"
        stroke={color}
        strokeWidth="0.5"
        opacity="0.3"
      />
    </svg>
  );
}

export function DecorativeWateringCan({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M30 60 L30 80 L70 80 L70 60 Q 70 50, 60 50 L40 50 Q 30 50, 30 60 Z"
        fill="#f59e0b"
        opacity="0.3"
        stroke="#d97706"
        strokeWidth="1.5"
      />
      <ellipse cx="50" cy="60" rx="22" ry="4" fill="#f59e0b" opacity="0.2" />
      <path
        d="M70 65 L85 55 Q 90 53, 92 58 L80 68 Z"
        fill="#f59e0b"
        opacity="0.3"
        stroke="#d97706"
        strokeWidth="1"
      />
      <rect x="45" y="40" width="10" height="15" rx="2" fill="#d97706" opacity="0.4" />
      <path d="M72 50 Q 75 45, 80 43 Q 83 41, 85 43" stroke="#6b7280" strokeWidth="1.5" fill="none" opacity="0.3" />
      <circle cx="90" cy="40" r="3" fill="#6b7280" opacity="0.2" />
      <circle cx="95" cy="35" r="2" fill="#6b7280" opacity="0.2" />
      <circle cx="100" cy="32" r="2" fill="#6b7280" opacity="0.2" />
      <circle cx="105" cy="30" r="1.5" fill="#6b7280" opacity="0.2" />
    </svg>
  );
}

export function DecorativePottedPlant({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M35 90 L30 110 L70 110 L65 90 Z"
        fill="#d97706"
        opacity="0.3"
        stroke="#b45309"
        strokeWidth="1.5"
      />
      <ellipse cx="50" cy="90" rx="18" ry="5" fill="#d97706" opacity="0.2" />
      <path d="M50 90 Q 45 70, 40 50 Q 38 40, 42 35" stroke="#059669" strokeWidth="2" fill="none" opacity="0.4" />
      <ellipse cx="42" cy="32" rx="6" ry="10" fill="#10b981" opacity="0.3" />
      <path d="M50 75 Q 55 65, 58 55 Q 60 48, 56 42" stroke="#059669" strokeWidth="2" fill="none" opacity="0.4" />
      <ellipse cx="56" cy="40" rx="6" ry="9" fill="#10b981" opacity="0.3" />
      <path d="M50 80 Q 45 65, 42 50 Q 40 42, 44 36" stroke="#059669" strokeWidth="1.5" fill="none" opacity="0.3" />
      <ellipse cx="44" cy="33" rx="5" ry="8" fill="#34d399" opacity="0.25" />
      <circle cx="50" cy="88" r="8" fill="#22c55e" opacity="0.4" />
    </svg>
  );
}

export function BlobShape({ className = "", color = "#fbbf24" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M100 20 Q 150 30, 170 70 Q 180 110, 150 145 Q 110 175, 60 160 Q 20 140, 25 95 Q 30 50, 70 30 Q 90 20, 100 20 Z"
        fill={color}
        opacity="0.15"
      />
    </svg>
  );
}
