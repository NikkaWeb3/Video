import React from 'react';
import {useCurrentFrame} from 'remotion';

export const Typewriter: React.FC<{
  text: string;
  startFrame: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
  cursor?: boolean;
  cursorColor?: string;
}> = ({text, startFrame, charsPerFrame = 1.1, style, cursor = true, cursorColor}) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const count = Math.min(text.length, Math.floor(elapsed * charsPerFrame));
  const done = count >= text.length;
  const visible = elapsed > 0;

  return (
    <span style={style}>
      {text.slice(0, count)}
      {visible && !done && (
        <span
          style={{
            display: 'inline-block',
            width: '0.5em',
            height: '1em',
            background: cursorColor ?? style?.color ?? '#7FFFA0',
            marginLeft: 2,
            transform: 'translateY(0.12em)',
            opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0,
          }}
        />
      )}
    </span>
  );
};
