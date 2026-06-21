export function DecoKeyframes() {
  return (
    <style>{`
      @keyframes floatY {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }
      @keyframes pulseSoft {
        0%, 100% { opacity: 0.04; transform: scale(1); }
        50% { opacity: 0.08; transform: scale(1.05); }
      }
    `}</style>
  );
}

export function Ring({ size, top, left, right, bottom, color = '#D84A3A', opacity = 0.07, borderWidth = 2 }: {
  size: number; top?: string | number; left?: string | number; right?: string | number; bottom?: string | number;
  color?: string; opacity?: number; borderWidth?: number;
}) {
  return (
    <div className="absolute rounded-full pointer-events-none" style={{ width: size, height: size, top, left, right, bottom, border: `${borderWidth}px solid ${color}`, opacity }} />
  );
}

export function GradientBlob({ size, top, left, right, bottom, color = '#D84A3A', opacity = 0.04 }: {
  size: number; top?: string | number; left?: string | number; right?: string | number; bottom?: string | number;
  color?: string; opacity?: number;
}) {
  return (
    <div className="absolute rounded-full pointer-events-none" style={{ width: size, height: size, top, left, right, bottom, background: `radial-gradient(circle, ${color} 0%, transparent 70%)`, opacity, filter: 'blur(40px)' }} />
  );
}

export function CoffeeBeanSVG({ size = 28, top, left, right, bottom, color = '#D84A3A', opacity = 0.08, rotate = 0 }: {
  size?: number; top?: string | number; left?: string | number; right?: string | number; bottom?: string | number;
  color?: string; opacity?: number; rotate?: number;
}) {
  return (
    <div className="absolute pointer-events-none" style={{ width: size * 1.6, height: size, top, left, right, bottom, opacity, transform: `rotate(${rotate}deg)` }}>
      <svg viewBox="0 0 48 30" fill="none" className="w-full h-full">
        <ellipse cx="24" cy="15" rx="22" ry="13" stroke={color} strokeWidth="2" fill="none" />
        <path d="M24 2 Q18 15 24 28" stroke={color} strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}
