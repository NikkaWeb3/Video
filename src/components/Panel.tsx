import React from 'react';

export const Panel: React.FC<{
  color: string;
  dashed?: boolean;
  style?: React.CSSProperties;
  glow?: boolean;
  children?: React.ReactNode;
}> = ({color, dashed = false, style, glow = true, children}) => {
  return (
    <div
      style={{
        border: `1px solid ${color}`,
        borderStyle: dashed ? 'dashed' : 'solid',
        borderRadius: 8,
        background: 'rgba(10,14,10,0.55)',
        boxShadow: glow ? `0 0 24px -8px ${color}` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
