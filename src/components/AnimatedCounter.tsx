import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

export const AnimatedCounter: React.FC<{
  from: number;
  to: number;
  startFrame: number;
  durationInFrames: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}> = ({from, to, startFrame, durationInFrames, decimals = 0, prefix = '', suffix = ''}) => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [startFrame, startFrame + durationInFrames], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </>
  );
};
