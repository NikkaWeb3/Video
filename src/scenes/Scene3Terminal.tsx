import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors} from '../theme';
import {GlowBackground} from '../components/GlowBackground';
import {TerminalWindow} from '../components/TerminalWindow';
import {Typewriter} from '../components/Typewriter';
import {Panel} from '../components/Panel';
import {AnimatedCounter} from '../components/AnimatedCounter';
import {CompoundChart} from '../components/CompoundChart';
import {monoFontFamily} from '../components/Fonts';

type Cycle = {start: number; time: string; bidYes: string; askNo: string; profit: string};

const CYCLES: Cycle[] = [
  {start: 20, time: '14:32:01.284', bidYes: '0.54', askNo: '0.48', profit: '0.05'},
  {start: 90, time: '14:32:04.017', bidYes: '0.57', askNo: '0.44', profit: '0.07'},
  {start: 150, time: '14:32:06.622', bidYes: '0.51', askNo: '0.52', profit: '0.03'},
  {start: 200, time: '14:32:08.945', bidYes: '0.59', askNo: '0.43', profit: '0.06'},
  {start: 242, time: '14:32:10.401', bidYes: '0.55', askNo: '0.47', profit: '0.04'},
];

const LINE_H = 27;
const CHARS_PER_FRAME = 3.2;

const LogLine: React.FC<{text: string; startFrame: number; index: number; color: string}> = ({
  text,
  startFrame,
  index,
  color,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [startFrame - 2, startFrame + 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        top: 18 + index * LINE_H,
        left: 22,
        fontFamily: monoFontFamily,
        fontSize: 17,
        opacity,
      }}
    >
      <Typewriter text={text} startFrame={startFrame} charsPerFrame={CHARS_PER_FRAME} style={{color}} cursorColor={color} />
    </div>
  );
};

const StatCard: React.FC<{label: string; value: React.ReactNode; color: string}> = ({label, value, color}) => (
  <Panel color={colors.greyDim} glow={false} style={{padding: '18px 26px', minWidth: 340}}>
    <div style={{fontFamily: monoFontFamily, fontSize: 14, color: colors.grey, letterSpacing: 1, marginBottom: 8}}>
      {label}
    </div>
    <div style={{fontFamily: monoFontFamily, fontSize: 32, fontWeight: 700, color}}>{value}</div>
  </Panel>
);

export const Scene3Terminal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const termIn = spring({frame, fps, config: {damping: 200}, durationInFrames: 24});
  const termOut = interpolate(frame, [258, 288], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const termOpacity = Math.min(termIn, termOut);
  const termTranslate = interpolate(termIn, [0, 1], [24, 0]) - interpolate(termOut, [0, 1], [0, -30]);

  const revealIn = interpolate(frame, [270, 320], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const chartProgress = interpolate(frame, [280, 350], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  const latencyBase = 3.4 + Math.sin(frame * 0.35) * 1.1 + Math.sin(frame * 0.9) * 0.5;
  const latency = Math.min(5, Math.max(2, latencyBase));

  const tradesTarget = 247;
  const pnlTarget = 128.4;

  return (
    <AbsoluteFill>
      <GlowBackground />

      <AbsoluteFill style={{opacity: termOpacity, transform: `translateY(${termTranslate}px)`}}>
        <div style={{position: 'absolute', left: 960, top: 90, transform: 'translateX(-50%)'}}>
          <TerminalWindow width={940} height={470} title="PolyGate Terminal v1.0.4">
            {CYCLES.flatMap((c, ci) => {
              const i0 = ci * 3;
              return [
                <LogLine
                  key={`${ci}-0`}
                  index={i0}
                  startFrame={c.start}
                  color={colors.white}
                  text={`[${c.time}] BID YES $${c.bidYes} x ASK NO $${c.askNo}`}
                />,
                <LogLine
                  key={`${ci}-1`}
                  index={i0 + 1}
                  startFrame={c.start + 16}
                  color={colors.blue}
                  text={`[${c.time}] FILL YES ✓ FILL NO ✓`}
                />,
                <LogLine
                  key={`${ci}-2`}
                  index={i0 + 2}
                  startFrame={c.start + 32}
                  color={colors.green}
                  text={`[${c.time}] SETTLE → PROFIT: +$${c.profit}`}
                />,
              ];
            })}
          </TerminalWindow>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 960,
            top: 600,
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 24,
          }}
        >
          <StatCard
            label="TRADES"
            color={colors.green}
            value={<AnimatedCounter from={0} to={tradesTarget} startFrame={0} durationInFrames={230} decimals={0} />}
          />
          <StatCard label="WIN RATE" color={colors.green} value="95.3%" />
          <StatCard
            label="P&L"
            color={colors.green}
            value={<AnimatedCounter from={0} to={pnlTarget} startFrame={0} durationInFrames={230} decimals={2} prefix="+$" />}
          />
          <StatCard label="LATENCY" color={colors.blue} value={`${latency.toFixed(1)}ms`} />
        </div>
      </AbsoluteFill>

      {/* final reveal: ~1%/day + compound chart */}
      <AbsoluteFill
        style={{
          opacity: revealIn,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: monoFontFamily,
            fontSize: 88,
            fontWeight: 700,
            color: colors.green,
            textShadow: `0 0 ${36 * revealIn}px ${colors.green}`,
            transform: `scale(${interpolate(revealIn, [0, 1], [0.85, 1])})`,
          }}
        >
          ~1% / day
        </div>
        <div style={{fontFamily: monoFontFamily, fontSize: 18, color: colors.grey, letterSpacing: 1}}>
          $10,000 &rarr; $13,500 &middot; 30 DAYS COMPOUND
        </div>
        <CompoundChart width={760} height={230} progress={chartProgress} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
