export function FastIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Background circle */}
      <circle cx="100" cy="100" r="95" fill="url(#fastGradient)" opacity="0.1" />
      
      {/* Speed lines */}
      <path d="M 40 100 L 60 100" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
      <path d="M 30 85 L 55 85" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M 35 115 L 60 115" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      
      {/* Car moving */}
      <g>
        <rect x="90" y="85" width="60" height="30" rx="6" fill="#3B82F6" />
        <rect x="95" y="78" width="18" height="10" rx="1" fill="#E0F2FE" opacity="0.6" />
        <rect x="125" y="78" width="18" height="10" rx="1" fill="#E0F2FE" opacity="0.6" />
        <circle cx="105" cy="120" r="6" fill="#1F2937" />
        <circle cx="135" cy="120" r="6" fill="#1F2937" />
      </g>
      
      {/* Checkmark */}
      <path
        d="M 170 95 L 175 105 L 185 85"
        stroke="#10B981"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      <defs>
        <linearGradient id="fastGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
