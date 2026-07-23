import React from 'react';
import {colors} from '../theme';
import {monoFontFamily} from './Fonts';

export const TerminalWindow: React.FC<{
  width: number;
  height: number;
  title: string;
  children?: React.ReactNode;
}> = ({width, height, title, children}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 10,
        border: `1px solid ${colors.greyDim}`,
        background: 'rgba(8,11,8,0.85)',
        boxShadow: `0 0 40px -12px ${colors.green}`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          height: 44,
          display: 'flex',
          alignItems: 'center',
          padding: '0 18px',
          borderBottom: `1px solid ${colors.greyDim}`,
          gap: 10,
          flexShrink: 0,
        }}
      >
        <div style={{width: 12, height: 12, borderRadius: 6, background: '#F25E5E'}} />
        <div style={{width: 12, height: 12, borderRadius: 6, background: '#F2D25E'}} />
        <div style={{width: 12, height: 12, borderRadius: 6, background: '#5EF28A'}} />
        <div
          style={{
            marginLeft: 14,
            fontFamily: monoFontFamily,
            fontSize: 15,
            color: colors.grey,
            letterSpacing: 0.5,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{flex: 1, position: 'relative', overflow: 'hidden'}}>{children}</div>
    </div>
  );
};
