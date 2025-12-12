export function SafeIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Background circle */}
      <circle cx="100" cy="100" r="95" fill="url(#safeGradient)" opacity="0.1" />
      
      {/* Shield */}
      <path
        d="M 100 50 L 140 70 L 140 120 C 140 150 100 160 100 160 C 100 160 60 150 60 120 L 60 70 Z"
        stroke="#3B82F6"
        strokeWidth="2"
        fill="#E0F2FE"
        opacity="0.3"
      />
      
      {/* Lock */}
      <rect x="85" y="105" width="30" height="25" rx="3" stroke="#3B82F6" strokeWidth="2" fill="none" />
      <path
        d="M 88 105 V 95 C 88 88 93 83 100 83 C 107 83 112 88 112 95 V 105"
        stroke="#3B82F6"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="100" cy="118" r="2" fill="#3B82F6" />
      
      {/* Checkmark */}
      <path
        d="M 120 90 L 130 100 L 145 75"
        stroke="#10B981"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      <defs>
        <linearGradient id="safeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
