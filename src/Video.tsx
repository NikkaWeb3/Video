import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {colors} from './theme';
import {FontFaces, monoFontFamily} from './components/Fonts';
import {Scene1Logo} from './scenes/Scene1Logo';
import {Scene2Flow} from './scenes/Scene2Flow';
import {Scene3Terminal} from './scenes/Scene3Terminal';
import {Scene4Architecture} from './scenes/Scene4Architecture';
import {Scene5Outro} from './scenes/Scene5Outro';
import {SCENES} from './theme';

export const PolyGateVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: colors.bg, fontFamily: monoFontFamily}}>
      <FontFaces />
      <Sequence from={SCENES.scene1.from} durationInFrames={SCENES.scene1.durationInFrames}>
        <Scene1Logo />
      </Sequence>
      <Sequence from={SCENES.scene2.from} durationInFrames={SCENES.scene2.durationInFrames}>
        <Scene2Flow />
      </Sequence>
      <Sequence from={SCENES.scene3.from} durationInFrames={SCENES.scene3.durationInFrames}>
        <Scene3Terminal />
      </Sequence>
      <Sequence from={SCENES.scene4.from} durationInFrames={SCENES.scene4.durationInFrames}>
        <Scene4Architecture />
      </Sequence>
      <Sequence from={SCENES.scene5.from} durationInFrames={SCENES.scene5.durationInFrames}>
        <Scene5Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
