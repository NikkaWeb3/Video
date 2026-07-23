export const colors = {
  bg: '#0a0e0a',
  bgDeep: '#050705',
  green: '#7FFFA0',
  greenDim: 'rgba(127, 255, 160, 0.35)',
  blue: '#5EC8F2',
  blueDim: 'rgba(94, 200, 242, 0.35)',
  purple: '#A78BFA',
  purpleDim: 'rgba(167, 139, 250, 0.35)',
  orange: '#F2A65E',
  white: '#F5F7F5',
  grey: '#7A857E',
  greyDim: '#3A423C',
};

export const FPS = 30;

export const SCENES = {
  scene1: {from: 0, durationInFrames: 5 * FPS},
  scene2: {from: 5 * FPS, durationInFrames: 13 * FPS},
  scene3: {from: 18 * FPS, durationInFrames: 12 * FPS},
  scene4: {from: 30 * FPS, durationInFrames: 10 * FPS},
  scene5: {from: 40 * FPS, durationInFrames: 5 * FPS},
};

export const TOTAL_DURATION = 45 * FPS;
