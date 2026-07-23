import React from 'react';

const hexPoints = (w: number, h: number) => {
  const points = [
    [w * 0.5, 0],
    [w, h * 0.25],
    [w, h * 0.75],
    [w * 0.5, h],
    [0, h * 0.75],
    [0, h * 0.25],
  ];
  return points.map((p) => p.join(',')).join(' ');
};

export const Hexagon: React.FC<{
  width: number;
  height: number;
  stroke: string;
  strokeWidth?: number;
  fillGlow?: string;
  glowOpacity?: number;
  children?: React.ReactNode;
}> = ({width, height, stroke, strokeWidth = 1.5, fillGlow, glowOpacity = 0.12, children}) => {
  return (
    <div style={{position: 'relative', width, height}}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{position: 'absolute', top: 0, left: 0, overflow: 'visible'}}
      >
        <defs>
          <filter id="hexGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {fillGlow && (
          <polygon
            points={hexPoints(width, height)}
            fill={fillGlow}
            opacity={glowOpacity}
          />
        )}
        <polygon
          points={hexPoints(width, height)}
          fill="rgba(10,14,10,0.6)"
          stroke={stroke}
          strokeWidth={strokeWidth}
          filter="url(#hexGlow)"
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width,
          height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
};
