import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../theme';
import {GlowBackground} from '../components/GlowBackground';
import {Logo} from '../components/Logo';
import {Typewriter} from '../components/Typewriter';
import {monoFontFamily} from '../components/Fonts';

export const Scene1Logo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const entrance = spring({frame, fps, config: {damping: 200, mass: 1.4}, durationInFrames: 45});
  const opacity = interpolate(frame, [0, 35], [0, 1], {extrapolateRight: 'clamp'});
  const translateY = interpolate(entrance, [0, 1], [40, 0]);
  const glow = interpolate(frame, [0, 45], [0, 1], {extrapolateRight: 'clamp'});

  const tagline = 'Autonomous spread-arbitrage protocol on Polymarket.';

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <GlowBackground glowOpacity={glow} />
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        <div
          style={{
            opacity,
            transform: `translateY(${translateY}px)`,
          }}
        >
          <Logo fontSize={104} glow={glow} />
        </div>
        <div
          style={{
            fontFamily: monoFontFamily,
            fontSize: 26,
            color: colors.grey,
            minHeight: 32,
          }}
        >
          <Typewriter text={tagline} startFrame={42} charsPerFrame={1.15} style={{color: colors.grey}} cursorColor={colors.green} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
