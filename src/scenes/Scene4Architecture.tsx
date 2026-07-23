import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../theme';
import {GlowBackground} from '../components/GlowBackground';
import {Hexagon} from '../components/Hexagon';
import {Panel} from '../components/Panel';
import {SignalArc} from '../components/SignalArc';
import {monoFontFamily} from '../components/Fonts';

const AGENTS = [
  {x: 480, color: colors.green, name: 'Agent #1', tag: 'ELECTION-2024', delay: 8},
  {x: 960, color: colors.blue, name: 'Agent #2', tag: 'FED-RATE', delay: 20},
  {x: 1440, color: colors.purple, name: 'Agent #3', tag: 'BTC-100K', delay: 32},
];

const AGENT_Y = 340;
const MONITOR: [number, number] = [960, 760];

export const Scene4Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleIn = interpolate(frame, [0, 16], [0, 1], {extrapolateRight: 'clamp'});
  const monitorIn = spring({frame, fps, delay: 55, config: {damping: 200}, durationInFrames: 26});
  const linesActive = frame > 74;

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
          opacity: titleIn,
        }}
      >
        SERVER ARCHITECTURE
      </div>

      {AGENTS.map((a) => {
        const bottom: [number, number] = [a.x, AGENT_Y + 100];
        return (
          <SignalArc
            key={`line-${a.name}`}
            from={bottom}
            to={MONITOR}
            curve={-40}
            color={a.color}
            active={linesActive}
            startFrame={74}
            speed={0.016}
          />
        );
      })}

      {AGENTS.map((a) => {
        const spr = spring({frame, fps, delay: a.delay, config: {damping: 200}, durationInFrames: 22});
        return (
          <div
            key={a.name}
            style={{
              position: 'absolute',
              left: a.x,
              top: AGENT_Y,
              transform: `translate(-50%, -50%) scale(${interpolate(spr, [0, 1], [0.7, 1])})`,
              opacity: spr,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <Hexagon width={200} height={175} stroke={a.color} fillGlow={a.color} glowOpacity={0.14}>
              <div style={{fontFamily: monoFontFamily, textAlign: 'center', color: a.color, fontWeight: 700}}>
                <div style={{fontSize: 20}}>{a.name}</div>
              </div>
            </Hexagon>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 14,
                color: colors.grey,
                border: `1px dashed ${a.color}`,
                borderRadius: 6,
                padding: '4px 12px',
                letterSpacing: 1,
              }}
            >
              {a.tag}
            </div>
          </div>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: MONITOR[0],
          top: MONITOR[1],
          transform: `translate(-50%, -50%) translateY(${interpolate(monitorIn, [0, 1], [30, 0])}px)`,
          opacity: monitorIn,
        }}
      >
        <Panel
          color={colors.grey}
          dashed
          glow={false}
          style={{
            fontFamily: monoFontFamily,
            padding: '22px 40px',
            textAlign: 'center',
          }}
        >
          <div style={{fontSize: 22, color: colors.white, fontWeight: 700, letterSpacing: 1}}>
            Shared Risk Engine
          </div>
          <div style={{fontSize: 14, color: colors.grey, marginTop: 6, letterSpacing: 1}}>
            Monitor &middot; Position Sizing &middot; Kill-Switch
          </div>
        </Panel>
      </div>
    </AbsoluteFill>
  );
};
