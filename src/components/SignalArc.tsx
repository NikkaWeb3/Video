import React from 'react';
import {useCurrentFrame} from 'remotion';

const quadPoint = (
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  t: number
): [number, number] => {
  const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0];
  const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1];
  return [x, y];
};

export const SignalArc: React.FC<{
  from: [number, number];
  to: [number, number];
  curve: number;
  color: string;
  active: boolean;
  startFrame: number;
  speed?: number;
  dotCount?: number;
}> = ({from, to, curve, color, active, startFrame, speed = 0.018, dotCount = 1}) => {
  const frame = useCurrentFrame();
  const mid: [number, number] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - curve];

  const d = `M ${from[0]},${from[1]} Q ${mid[0]},${mid[1]} ${to[0]},${to[1]}`;

  const elapsed = Math.max(0, frame - startFrame);

  return (
    <svg
      style={{position: 'absolute', top: 0, left: 0, overflow: 'visible', pointerEvents: 'none'}}
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeDasharray="6 6"
        opacity={active ? 0.55 : 0.18}
      />
      {active &&
        Array.from({length: dotCount}).map((_, i) => {
          const t = ((elapsed * speed + i / dotCount) % 1 + 1) % 1;
          const [x, y] = quadPoint(from, mid, to, t);
          const fade = Math.sin(t * Math.PI);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={4}
              fill={color}
              opacity={0.35 + 0.65 * fade}
              style={{filter: `drop-shadow(0 0 4px ${color})`}}
            />
          );
        })}
    </svg>
  );
};
