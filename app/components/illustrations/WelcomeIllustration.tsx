export function WelcomeIllustration() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Background circle */}
      <circle cx="100" cy="100" r="95" fill="url(#welcomeGradient)" opacity="0.1" />
      
      {/* Car */}
      <g>
        <rect x="60" y="100" width="80" height="40" rx="8" fill="#3B82F6" />
        <rect x="65" y="90" width="25" height="15" rx="2" fill="#E0F2FE" opacity="0.6" />
        <rect x="110" y="90" width="25" height="15" rx="2" fill="#E0F2FE" opacity="0.6" />
        <circle cx="75" cy="145" r="8" fill="#1F2937" />
        <circle cx="125" cy="145" r="8" fill="#1F2937" />
      </g>
      
      {/* Waves */}
      <path d="M 50 160 Q 60 155 70 160" stroke="#06B6D4" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M 130 160 Q 140 155 150 160" stroke="#06B6D4" strokeWidth="2" fill="none" opacity="0.5" />
      
      <defs>
        <linearGradient id="welcomeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
