import React from 'react';
import {AbsoluteFill} from 'remotion';
import {colors} from '../theme';

export const GlowBackground: React.FC<{
  glowOpacity?: number;
  showGrid?: boolean;
}> = ({glowOpacity = 1, showGrid = true}) => {
  return (
    <AbsoluteFill style={{backgroundColor: colors.bg}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(1100px 700px at 88% 108%, rgba(127,255,160,${
            0.14 * glowOpacity
          }) 0%, rgba(127,255,160,0) 60%)`,
        }}
      />
      {showGrid && (
        <AbsoluteFill
          style={{
            backgroundImage:
              'linear-gradient(rgba(127,255,160,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(127,255,160,0.035) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            opacity: 0.5,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
