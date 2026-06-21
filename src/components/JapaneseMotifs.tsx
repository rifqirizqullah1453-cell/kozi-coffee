// Rich Japanese decorative elements — 10% opacity, animated, corner-placed only
// 8 unique animation timings, 8 element types — no monotony

import { memo } from 'react';

// ─── 1. SAKURA ───
export const Sakura = memo(function Sakura({ s = 22, t, l, r, b, c = '#D84A3A', rot = 0, d = 5.2 }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; rot?: number; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{
      width: s, height: s, top: t, left: l, right: r, bottom: b,
      opacity: 0.2, transform: `rotate(${rot}deg)`, animation: `j1 ${d}s ease-in-out infinite`,
    }}>
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <path d="M12 2C10 6 6 10 2 12C6 14 10 18 12 22C14 18 18 14 22 12C18 10 14 6 12 2Z" fill={c} opacity="0.8" />
        <circle cx="12" cy="12" r="2.5" fill={c} opacity="1" />
      </svg>
    </div>
  );
});

// ─── 2. ENSO ───
export const Enso = memo(function Enso({ s = 90, t, l, r, b, c = '#5A3A2B', d = 6.7 }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{ width: s, height: s, top: t, left: l, right: r, bottom: b, opacity: 0.2, animation: `j2 ${d}s ease-in-out infinite` }}>
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
        <circle cx="50" cy="50" r="44" stroke={c} strokeWidth="3" strokeLinecap="round" strokeDasharray="250 90" opacity="0.95" />
        <circle cx="50" cy="50" r="30" stroke={c} strokeWidth="1.2" strokeLinecap="round" strokeDasharray="160 60" opacity="0.35" />
      </svg>
    </div>
  );
});

// ─── 3. MIZU ───
export const Mizu = memo(function Mizu({ s = 38, t, l, r, b, c = '#D84A3A', rot = 0, d = 7.3 }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; rot?: number; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{
      width: s, height: s, top: t, left: l, right: r, bottom: b,
      opacity: 0.2, transform: `rotate(${rot}deg)`, animation: `j3 ${d}s ease-in-out infinite`,
    }}>
      <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
        <circle cx="20" cy="20" r="16" stroke={c} strokeWidth="2.2" />
        <circle cx="20" cy="20" r="6" fill={c} opacity="0.5" />
        <line x1="4" y1="20" x2="12" y2="20" stroke={c} strokeWidth="2" />
        <line x1="28" y1="20" x2="36" y2="20" stroke={c} strokeWidth="2" />
      </svg>
    </div>
  );
});

// ─── 4. FUJI ───
export const Fuji = memo(function Fuji({ s = 60, t, l, r, b, c = '#5A3A2B' }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string;
}) {
  return (
    <div className="absolute pointer-events-none" style={{ width: s, height: s * 0.6, top: t, left: l, right: r, bottom: b, opacity: 0.2, animation: 'j4 8s ease-in-out infinite' }}>
      <svg viewBox="0 0 60 36" fill="none" className="w-full h-full">
        <path d="M30 4 L52 30 L56 33 L4 33 L8 30 Z" stroke={c} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        <line x1="22" y1="24" x2="38" y2="24" stroke={c} strokeWidth="1" opacity="0.5" />
      </svg>
    </div>
  );
});

// ─── 5. WAVE ───
export const Wave = memo(function Wave({ w = 55, t, l, r, b, c = '#D84A3A', rot = 0, d = 5.8 }: {
  w?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; rot?: number; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{
      width: w, height: w * 0.6, top: t, left: l, right: r, bottom: b,
      opacity: 0.2, transform: `rotate(${rot}deg)`, animation: `j2 ${d}s ease-in-out infinite`,
    }}>
      <svg viewBox="0 0 60 36" fill="none" className="w-full h-full">
        <path d="M0 18 Q15 2 30 18 Q45 34 60 18" stroke={c} strokeWidth="2" fill="none" />
      </svg>
    </div>
  );
});

// ─── 6. SENSU — Folding Fan ───
export const Sensu = memo(function Sensu({ s = 45, t, l, r, b, c = '#D84A3A', rot = 0, d = 6.2 }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; rot?: number; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{
      width: s, height: s * 1.1, top: t, left: l, right: r, bottom: b,
      opacity: 0.2, transform: `rotate(${rot}deg)`, animation: `j4 ${d}s ease-in-out infinite`,
    }}>
      <svg viewBox="0 0 40 44" fill="none" className="w-full h-full">
        <path d="M4 8 Q20 0 36 8 L32 38 Q20 42 8 38 Z" stroke={c} strokeWidth="1.5" fill="none" />
        <line x1="4" y1="8" x2="8" y2="38" stroke={c} strokeWidth="0.8" opacity="0.5" />
        <line x1="36" y1="8" x2="32" y2="38" stroke={c} strokeWidth="0.8" opacity="0.5" />
        <line x1="14" y1="4" x2="14" y2="40" stroke={c} strokeWidth="0.6" opacity="0.3" />
        <line x1="26" y1="4" x2="26" y2="40" stroke={c} strokeWidth="0.6" opacity="0.3" />
        <circle cx="20" cy="20" r="4" fill={c} opacity="0.2" />
      </svg>
    </div>
  );
});

// ─── 7. TSURU — Origami Crane ───
export const Tsuru = memo(function Tsuru({ s = 45, t, l, r, b, c = '#D84A3A', rot = 0, d = 7.8 }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; rot?: number; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{
      width: s * 1.2, height: s, top: t, left: l, right: r, bottom: b,
      opacity: 0.2, transform: `rotate(${rot}deg)`, animation: `j1 ${d}s ease-in-out infinite`,
    }}>
      <svg viewBox="0 0 48 40" fill="none" className="w-full h-full">
        <path d="M24 4 L36 20 L24 16 L12 20 Z" fill={c} opacity="0.4" />
        <path d="M24 16 L40 12 L36 20 Z" fill={c} opacity="0.3" />
        <path d="M24 16 L8 12 L12 20 Z" fill={c} opacity="0.3" />
        <path d="M24 16 L32 32 L24 28 L16 32 Z" fill={c} opacity="0.5" />
        <circle cx="24" cy="14" r="1.5" fill={c} opacity="0.8" />
      </svg>
    </div>
  );
});

// ─── 8. TEMARI — Decorative Ball ───
export const Temari = memo(function Temari({ s = 36, t, l, r, b, c = '#D84A3A', rot = 0, d = 9.1 }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; rot?: number; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{
      width: s, height: s, top: t, left: l, right: r, bottom: b,
      opacity: 0.2, transform: `rotate(${rot}deg)`, animation: `j5 ${d}s ease-in-out infinite`,
    }}>
      <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
        <circle cx="20" cy="20" r="18" stroke={c} strokeWidth="1.5" />
        <circle cx="20" cy="20" r="12" stroke={c} strokeWidth="1" opacity="0.5" />
        <line x1="2" y1="20" x2="38" y2="20" stroke={c} strokeWidth="0.8" />
        <line x1="20" y1="2" x2="20" y2="38" stroke={c} strokeWidth="0.8" />
        <line x1="7" y1="7" x2="33" y2="33" stroke={c} strokeWidth="0.8" />
        <line x1="33" y1="7" x2="7" y2="33" stroke={c} strokeWidth="0.8" />
        <circle cx="20" cy="20" r="3" fill={c} opacity="0.3" />
      </svg>
    </div>
  );
});

// ─── 9. CHOCHIN — Paper Lantern ───
export const Chochin = memo(function Chochin({ s = 38, t, l, r, b, c = '#D84A3A', rot = 0, d = 8.5 }: {
  s?: number; t?: string | number; l?: string | number; r?: string | number; b?: string | number;
  c?: string; rot?: number; d?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{
      width: s, height: s * 1.2, top: t, left: l, right: r, bottom: b,
      opacity: 0.2, transform: `rotate(${rot}deg)`, animation: `j3 ${d}s ease-in-out infinite`,
    }}>
      <svg viewBox="0 0 32 40" fill="none" className="w-full h-full">
        <rect x="10" y="2" width="12" height="4" rx="1" stroke={c} strokeWidth="1.2" />
        <rect x="6" y="6" width="20" height="22" rx="10" stroke={c} strokeWidth="1.5" />
        <line x1="6" y1="16" x2="26" y2="16" stroke={c} strokeWidth="0.7" opacity="0.4" />
        <line x1="6" y1="22" x2="26" y2="22" stroke={c} strokeWidth="0.7" opacity="0.4" />
        <rect x="10" y="28" width="12" height="3" rx="1" stroke={c} strokeWidth="1" />
        <line x1="16" y1="31" x2="16" y2="38" stroke={c} strokeWidth="0.8" opacity="0.5" />
      </svg>
    </div>
  );
});

// ─── KEYFRAMES — 5 unique, no monotony ───
export function JKey() {
  return (
    <style>{`
      @keyframes j1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-10px) rotate(3deg)} }
      @keyframes j2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-15px) rotate(-4deg)} }
      @keyframes j3 { 0%,100%{transform:translateY(0)} 33%{transform:translateY(-7px)} 66%{transform:translateY(-13px)} }
      @keyframes j4 { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(4deg)} }
      @keyframes j5 { 0%,100%{transform:scale(1) rotate(0deg)} 50%{transform:scale(1.06) rotate(2deg)} }
    `}</style>
  );
}
