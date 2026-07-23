import React from 'react';
import {Composition} from 'remotion';
import {PolyGateVideo} from './Video';
import {FPS, TOTAL_DURATION} from './theme';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="PolyGate"
        component={PolyGateVideo}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
