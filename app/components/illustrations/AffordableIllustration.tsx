export function AffordableIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Background circle */}
      <circle cx="100" cy="100" r="95" fill="url(#affordableGradient)" opacity="0.1" />
      
      {/* Wallet */}
      <rect x="60" y="80" width="80" height="50" rx="8" fill="#E0F2FE" opacity="0.4" stroke="#3B82F6" strokeWidth="2" />
      
      {/* Money */}
      <g>
        <circle cx="90" cy="95" r="12" fill="#F59E0B" />
        <text x="90" y="102" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">
          $
        </text>
      </g>
      
      <g>
        <circle cx="110" cy="110" r="12" fill="#F59E0B" />
        <text x="110" y="117" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">
          $
        </text>
      </g>
      
      <g>
        <circle cx="130" cy="95" r="12" fill="#F59E0B" />
        <text x="130" y="102" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">
          $
        </text>
      </g>
      
      {/* Savings arrow */}
      <path
        d="M 70 50 L 70 65"
        stroke="#10B981"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 65 60 L 70 50 L 75 60"
        stroke="#10B981"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      <defs>
        <linearGradient id="affordableGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
