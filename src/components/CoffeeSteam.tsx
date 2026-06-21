export default function CoffeeSteam({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      <svg width="60" height="80" viewBox="0 0 60 80" fill="none" className="opacity-20">
        <path
          d="M20 70 Q15 50 25 35 Q30 25 22 15"
          stroke="#A89E98"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          style={{ animation: 'steamFloat 3s ease-in-out infinite' }}
        />
        <path
          d="M30 75 Q35 55 28 40 Q22 30 30 18"
          stroke="#A89E98"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          style={{ animation: 'steamFloat 3s ease-in-out 0.5s infinite' }}
        />
        <path
          d="M40 70 Q38 52 45 38 Q48 28 42 16"
          stroke="#A89E98"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          style={{ animation: 'steamFloat 3s ease-in-out 1s infinite' }}
        />
      </svg>
      <style>{`
        @keyframes steamFloat {
          0%, 100% { opacity: 0; transform: translateY(0) scaleX(1); }
          30% { opacity: 0.6; }
          60% { opacity: 0.3; transform: translateY(-15px) scaleX(1.1); }
          100% { opacity: 0; transform: translateY(-25px) scaleX(0.9); }
        }
      `}</style>
    </div>
  );
}
