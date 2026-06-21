import { useState, useEffect } from 'react';
import { Coffee } from 'lucide-react';

export default function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 1800);
    const hideTimer = setTimeout(() => setHidden(true), 2300);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#FAF8F4] flex flex-col items-center justify-center transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Logo animation */}
      <div className="relative flex flex-col items-center">
        {/* Pulsing circle behind */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ animation: 'preloaderPulse 1.5s ease-out infinite' }}
        >
          <div className="w-24 h-24 rounded-full bg-[#D84A3A]/10" />
        </div>

        {/* KOZI Logo */}
        <img
          src="/assets/kozi-logo.png"
          alt="KOZI"
          className="h-16 w-auto relative z-10"
          style={{ animation: 'preloaderScale 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
        />

        {/* Coffee icon below */}
        <div
          className="mt-4"
          style={{ animation: 'preloaderFadeUp 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
        >
          <Coffee size={20} className="text-[#D84A3A]" />
        </div>

        {/* Loading bar */}
        <div className="mt-6 w-32 h-0.5 bg-[#E8DCCB]/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D84A3A] rounded-full"
            style={{ animation: 'preloaderBar 1.5s ease-out forwards' }}
          />
        </div>

        {/* Tagline */}
        <p
          className="mt-4 font-nunito text-[10px] tracking-[0.2em] uppercase text-[#A89E98] font-bold"
          style={{ animation: 'preloaderFadeUp 1.8s 0.2s cubic-bezier(0.4, 0, 0.2, 1) both' }}
        >
          We Care About Coffee
        </p>
      </div>

      <style>{`
        @keyframes preloaderPulse {
          0% { transform: scale(0.8); opacity: 0.6; }
          50% { transform: scale(1.2); opacity: 0.2; }
          100% { transform: scale(0.8); opacity: 0.6; }
        }
        @keyframes preloaderScale {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes preloaderFadeUp {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes preloaderBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
