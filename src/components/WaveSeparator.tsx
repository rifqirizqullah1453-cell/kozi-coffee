interface WaveSeparatorProps {
  fill?: string;
  flip?: boolean;
  height?: number;
}

export default function WaveSeparator({ fill = '#FAF8F4', flip = false, height = 80 }: WaveSeparatorProps) {
  return (
    <div className="w-full overflow-hidden leading-[0]" style={{ marginTop: flip ? '-1px' : 0, marginBottom: flip ? 0 : '-1px' }}>
      <svg
        className="relative block w-full"
        style={{ height: `${height}px` }}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {flip ? (
          <path
            d="M0,0 C120,40 240,80 360,60 C480,40 600,0 720,20 C840,40 960,80 1080,60 C1200,40 1320,0 1440,20 L1440,0 L0,0 Z"
            fill={fill}
          />
        ) : (
          <path
            d="M0,60 C120,100 240,20 360,60 C480,100 600,20 720,60 C840,100 960,20 1080,60 C1200,100 1320,20 1440,60 L1440,120 L0,120 Z"
            fill={fill}
          />
        )}
      </svg>
    </div>
  );
}
