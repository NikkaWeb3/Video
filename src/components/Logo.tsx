import React from 'react';
import {colors} from '../theme';
import {monoFontFamily} from './Fonts';

export const Logo: React.FC<{fontSize: number; glow?: number}> = ({fontSize, glow = 0}) => {
  return (
    <div
      style={{
        fontFamily: monoFontFamily,
        fontSize,
        fontWeight: 700,
        letterSpacing: -1,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{color: colors.white}}>Poly</span>
      <span
        style={{
          color: colors.green,
          textShadow: glow > 0 ? `0 0 ${18 * glow}px ${colors.green}` : undefined,
        }}
      >
        Gate
      </span>
    </div>
  );
};
