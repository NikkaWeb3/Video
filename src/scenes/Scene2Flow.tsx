import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../theme';
import {GlowBackground} from '../components/GlowBackground';
import {Panel} from '../components/Panel';
import {Hexagon} from '../components/Hexagon';
import {SignalArc} from '../components/SignalArc';
import {monoFontFamily} from '../components/Fonts';

const LEFT: [number, number] = [430, 400];
const RIGHT: [number, number] = [1490, 400];
const CENTER: [number, number] = [960, 430];

export const Scene2Flow: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const leftIn = spring({frame, fps, delay: 4, config: {damping: 200}, durationInFrames: 24});
  const rightIn = spring({frame, fps, delay: 16, config: {damping: 200}, durationInFrames: 24});
  const hexIn = spring({frame, fps, delay: 34, config: {damping: 200}, durationInFrames: 24});

  const arcsActive = frame > 46;

  const bottomIn = spring({frame, fps, delay: 95, config: {damping: 200}, durationInFrames: 26});
  const profitIn = spring({frame, fps, delay: 128, config: {damping: 14, mass: 0.6}, durationInFrames: 20});
  const profitGlow = interpolate(frame, [128, 160], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const blockStyle: React.CSSProperties = {
    fontFamily: monoFontFamily,
    fontSize: 24,
    fontWeight: 600,
    padding: '22px 30px',
    whiteSpace: 'nowrap',
  };

  return (
    <AbsoluteFill>
      <GlowBackground />

      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 60,
          fontFamily: monoFontFamily,
          fontSize: 20,
          color: colors.grey,
          letterSpacing: 2,
        }}
      >
        SPREAD ARBITRAGE
      </div>

      {/* signal arcs behind blocks */}
      <SignalArc from={LEFT} to={CENTER} curve={-90} color={colors.green} active={arcsActive} startFrame={46} speed={0.02} />
      <SignalArc from={RIGHT} to={CENTER} curve={-90} color={colors.blue} active={arcsActive} startFrame={46} speed={0.02} />

      {/* left block */}
      <div
        style={{
          position: 'absolute',
          left: LEFT[0],
          top: LEFT[1],
          transform: `translate(-50%, -50%) translateY(${interpolate(leftIn, [0, 1], [16, 0])}px)`,
          opacity: leftIn,
        }}
      >
        <Panel color={colors.green} style={blockStyle}>
          <span style={{color: colors.grey, fontSize: 15, display: 'block', marginBottom: 6}}>YES LEG</span>
          <span style={{color: colors.green}}>LIMIT BID YES $0.56</span>
        </Panel>
      </div>

      {/* right block */}
      <div
        style={{
          position: 'absolute',
          left: RIGHT[0],
          top: RIGHT[1],
          transform: `translate(-50%, -50%) translateY(${interpolate(rightIn, [0, 1], [16, 0])}px)`,
          opacity: rightIn,
        }}
      >
        <Panel color={colors.blue} style={blockStyle}>
          <span style={{color: colors.grey, fontSize: 15, display: 'block', marginBottom: 6}}>NO LEG</span>
          <span style={{color: colors.blue}}>LIMIT BID NO $0.48</span>
        </Panel>
      </div>

      {/* center hexagon */}
      <div
        style={{
          position: 'absolute',
          left: CENTER[0],
          top: CENTER[1],
          transform: `translate(-50%, -50%) scale(${interpolate(hexIn, [0, 1], [0.7, 1])})`,
          opacity: hexIn,
        }}
      >
        <Hexagon width={230} height={200} stroke={colors.purple} fillGlow={colors.purple} glowOpacity={0.16}>
          <div style={{fontFamily: monoFontFamily, textAlign: 'center', color: colors.purple, fontWeight: 700}}>
            <div style={{fontSize: 22}}>AI Agent</div>
            <div style={{fontSize: 13, color: colors.grey, marginTop: 4, letterSpacing: 1}}>PolyGate</div>
          </div>
        </Hexagon>
      </div>

      {/* bottom total/profit panel */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 110,
          transform: `translateX(-50%) translateY(${interpolate(bottomIn, [0, 1], [40, 0])}px)`,
          opacity: bottomIn,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <Panel
          color={colors.greyDim}
          glow={false}
          style={{
            fontFamily: monoFontFamily,
            fontSize: 22,
            color: colors.white,
            padding: '16px 34px',
          }}
        >
          TOTAL: $1.04 <span style={{color: colors.grey}}>&rarr;</span> SELL: $1.00
        </Panel>

        <div
          style={{
            fontFamily: monoFontFamily,
            fontSize: 56,
            fontWeight: 700,
            color: colors.green,
            opacity: profitIn,
            transform: `scale(${interpolate(profitIn, [0, 1], [0.8, 1])})`,
            textShadow: `0 0 ${28 * profitGlow}px ${colors.green}`,
          }}
        >
          PROFIT: +$0.04
        </div>
      </div>
    </AbsoluteFill>
  );
};
