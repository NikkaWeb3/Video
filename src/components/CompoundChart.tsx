import React from 'react';
import {colors} from '../theme';
import {monoFontFamily} from './Fonts';

const DAYS = 30;
const START = 10000;
const END = 13500;
const DAILY = Math.pow(END / START, 1 / DAYS);

const values = Array.from({length: DAYS + 1}).map((_, i) => START * Math.pow(DAILY, i));

export const CompoundChart: React.FC<{width: number; height: number; progress: number}> = ({
  width,
  height,
  progress,
}) => {
  const padL = 60;
  const padB = 30;
  const padT = 16;
  const chartW = width - padL - 10;
  const chartH = height - padB - padT;

  const x = (i: number) => padL + (i / DAYS) * chartW;
  const y = (v: number) => padT + chartH - ((v - START) / (END - START)) * chartH;

  let d = `M ${x(0)},${y(values[0])}`;
  for (let i = 1; i <= DAYS; i++) {
    d += ` L ${x(i)},${y(values[i - 1])} L ${x(i)},${y(values[i])}`;
  }

  const areaD = `${d} L ${x(DAYS)},${padT + chartH} L ${x(0)},${padT + chartH} Z`;

  return (
    <svg width={width} height={height} style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="chartFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colors.green} stopOpacity={0.35} />
          <stop offset="100%" stopColor={colors.green} stopOpacity={0} />
        </linearGradient>
      </defs>

      {[START, (START + END) / 2, END].map((v) => (
        <g key={v}>
          <line x1={padL} x2={width} y1={y(v)} y2={y(v)} stroke={colors.greyDim} strokeWidth={1} />
          <text x={padL - 10} y={y(v) + 4} fill={colors.grey} fontSize={13} fontFamily={monoFontFamily} textAnchor="end">
            ${Math.round(v).toLocaleString('en-US')}
          </text>
        </g>
      ))}

      <clipPath id="chartReveal">
        <rect x={0} y={0} width={padL + chartW * progress} height={height} />
      </clipPath>

      <g clipPath="url(#chartReveal)">
        <path d={areaD} fill="url(#chartFade)" />
        <path d={d} fill="none" stroke={colors.green} strokeWidth={2.5} style={{filter: `drop-shadow(0 0 4px ${colors.green})`}} />
      </g>

      <text x={x(0)} y={height} fill={colors.grey} fontSize={13} fontFamily={monoFontFamily}>
        Day 0
      </text>
      <text x={x(DAYS)} y={height} fill={colors.grey} fontSize={13} fontFamily={monoFontFamily} textAnchor="end">
        Day 30
      </text>
    </svg>
  );
};
