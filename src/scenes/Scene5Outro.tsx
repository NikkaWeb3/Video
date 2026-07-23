import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../theme';
import {GlowBackground} from '../components/GlowBackground';
import {Logo} from '../components/Logo';
import {monoFontFamily} from '../components/Fonts';

export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoIn = spring({frame, fps, config: {damping: 200, mass: 1.2}, durationInFrames: 26});
  const glow = interpolate(frame, [0, 40], [0, 1], {extrapolateRight: 'clamp'});
  const taglineOpacity = interpolate(frame, [26, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const urlOpacity = interpolate(frame, [42, 58], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const urlSpring = spring({frame, fps, delay: 42, config: {damping: 200}, durationInFrames: 20});

  const fadeToBlack = interpolate(frame, [125, 150], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <GlowBackground glowOpacity={glow} />

      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26}}>
        <div
          style={{
            opacity: logoIn,
            transform: `scale(${interpolate(logoIn, [0, 1], [0.85, 1])})`,
          }}
        >
          <Logo fontSize={120} glow={glow} />
        </div>

        <div
          style={{
            fontFamily: monoFontFamily,
            fontSize: 24,
            color: colors.grey,
            opacity: taglineOpacity,
            letterSpacing: 1,
          }}
        >
          Autonomous spread-arbitrage protocol on Polymarket.
        </div>

        <div
          style={{
            opacity: urlOpacity,
            transform: `translateY(${interpolate(urlSpring, [0, 1], [12, 0])}px)`,
            border: `1px solid ${colors.green}`,
            borderRadius: 8,
            padding: '12px 32px',
            marginTop: 12,
            boxShadow: `0 0 24px -6px ${colors.green}`,
          }}
        >
          <span style={{fontFamily: monoFontFamily, fontSize: 22, color: colors.green, fontWeight: 700, letterSpacing: 1}}>
            polygate.tech
          </span>
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{backgroundColor: '#000000', opacity: fadeToBlack}} />
    </AbsoluteFill>
  );
};
