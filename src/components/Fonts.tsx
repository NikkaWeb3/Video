import React from 'react';
import {staticFile} from 'remotion';

export const monoFontFamily = 'JetBrains Mono';

const weights: {weight: number; file: string}[] = [
  {weight: 400, file: 'jetbrains-mono-latin-400-normal.woff2'},
  {weight: 600, file: 'jetbrains-mono-latin-600-normal.woff2'},
  {weight: 700, file: 'jetbrains-mono-latin-700-normal.woff2'},
];

export const FontFaces: React.FC = () => (
  <style>
    {weights
      .map(
        ({weight, file}) => `
        @font-face {
          font-family: '${monoFontFamily}';
          src: url('${staticFile(`fonts/${file}`)}') format('woff2');
          font-weight: ${weight};
          font-style: normal;
          font-display: block;
        }
      `
      )
      .join('\n')}
  </style>
);
