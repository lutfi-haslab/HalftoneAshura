/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UIMode = 'simple' | 'advanced';
export type FitMode = 'fit-square' | 'cover' | 'contain' | 'original';
export type GridType = 'square' | 'hexagonal' | 'radial' | 'line' | 'ring';
export type SourceChannel = 'luminance' | 'red' | 'green' | 'blue' | 'alpha';
export type DistributionType = 'random' | 'voronoi' | 'ordered';
export type ElementShape =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'cross'
  | 'line-width'
  | 'hexagon';
export type PaletteMode = 'monochrome' | 'duotone' | 'sampled';

export interface HalftoneParams {
  uiMode: UIMode;
  fitMode: FitMode;
  resolution: number;
  blur: number;
  gamma: number;
  contrast: number;
  clampLow: number;
  clampHigh: number;
  sharpenAmount: number; // For advanced sharpening overlay

  gridType: GridType;
  spacing: number;
  rotation: number;
  shiftX: number;
  shiftY: number;
  aspectRatio: number; // Grid compression/stretch multiplier
  jitter: number; // Jitter perturbation on nodes

  sourceChannel: SourceChannel;
  invertSampling: boolean;
  invertOutput: boolean;
  channelMode: 'luminance' | 'cmyk' | 'rgb_split' | 'per_channel_luminance';
  transferCurve: 'linear' | 'exponential' | 'sigmoid' | 'step';

  stipplingActive: boolean;
  stipplingPoints: number;
  stipplingDistribution: DistributionType;

  elementShape: ElementShape;
  minSize: number;
  maxSize: number;
  rotationTracking: 'none' | 'brightness' | 'radial_center';
  edgeSmoothing: boolean;

  paletteMode: PaletteMode;
  foregroundColor: string;
  backgroundColor: string;
  renderMode: 'monochrome' | 'duotone' | 'sampled_original' | 'cmyk_screen';
  blendMode: 'normal' | 'multiply' | 'screen' | 'overlay';
  selectedPresetId: string;

  // New settings from the GUI configuration presets
  gridSwirl: number;
  gridRadius: number;
  sampleSawtooth: number;
  sampleTriangleWave: number;
  sampleDepth: number;
  shapeStrength: number;
  shapeScale: number;
  shapeAngle: number;
  shapeOutline: boolean;
  shapeLineWidth: number;
  alpha: number;
  shade: number;
  original: boolean;
  transparent: boolean;
  decompose: boolean;
  sort: string;
  reverse: boolean;
  channel1: string;
  color1: string;
  channel2: string;
  color2: string;
  channel3: string;
  color3: string;
  noiseEnable: boolean;
  noiseScale: number;
  noiseStrength: number;
  noiseDisplace: number;
  noiseOffset: number;
  noiseRepeat: number;
}

export const PRESETS_DATA: Record<string, any> = {
  Default: {
    gridType: 'Square',
    gridSpace: 15,
    gridAngle: 0,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 1,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 1,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 1,
    shapeScale: 1,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#ffffff',
    foreground: '#000000',
    alpha: 1,
    shade: 0,
    original: false,
    transparent: false,
    decompose: false,
    reverse: false,
    sort: 'None',
    channel1: 'Red',
    channel2: 'Green',
    channel3: 'Blue',
    color1: '#ff0000',
    color2: '#00ff00',
    color3: '#0000ff',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  'Black/White': {
    gridType: 'Hexagonal',
    gridSpace: 10,
    gridAngle: -35,
    gridRadius: 1,
    channel: 'Black',
    sampleInvert: false,
    sampleClipMin: 0,
    sampleClipMax: 1,
    sampleSawtooth: 1,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeScale: 2,
    shapeAngle: 0,
    shapeStrength: 1,
    shapeOutline: false,
    foreground: '#000000',
    background: '#cfcfcf',
    alpha: 1,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    sort: 'Radius',
    reverse: false,
    channel1: 'Black',
    color1: '#000000',
    channel2: 'Luminance',
    color2: '#ffffff',
    channel3: 'None',
    color3: '#7f7f7f',
    noiseEnable: false,
    noiseOffset: 0,
    noiseDisplace: 0.5,
    noiseScale: 1,
    noiseStrength: 1,
    gridSwirl: 0,
    shapeLineWidth: 0.75,
    noiseRepeat: 10,
  },
  'Graph Paper': {
    gridType: 'Hexagonal',
    gridSpace: 20,
    gridAngle: -20,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 1,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 1.2,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 1,
    shapeScale: 3.8,
    shapeAngle: 0,
    shapeOutline: true,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#ffffff',
    foreground: '#000000',
    alpha: 0.85,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Radius',
    channel1: 'Luminance',
    channel2: 'Black',
    channel3: 'Black',
    color1: '#6edcff',
    color2: '#3c3c3c',
    color3: '#f75757',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  Yantra: {
    gridType: 'Hexagonal',
    gridSpace: 60,
    gridAngle: 30,
    gridSwirl: 0,
    gridRadius: 0.5,
    sampleClipMax: 1,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 1,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Triangle',
    shapeStrength: 0.62,
    shapeScale: 1,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#ffffff',
    foreground: '#000000',
    alpha: 1,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'None',
    channel1: 'Black',
    channel2: 'Luminance',
    channel3: 'None',
    color1: '#d21818',
    color2: '#141414',
    color3: '#000000',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  Etnic: {
    gridType: 'Hexagonal',
    gridSpace: 10,
    gridAngle: 0,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 1,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 1.89,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 1,
    shapeScale: 3.8,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#ffffff',
    foreground: '#000000',
    alpha: 1,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Radius',
    channel1: 'Black',
    channel2: 'Black',
    channel3: 'Luminance',
    color1: '#f75757',
    color2: '#3c3c3c',
    color3: '#ffffff',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  Glitch: {
    gridType: 'Hexagonal',
    gridSpace: 6,
    gridAngle: 0,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 0.96,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 4.57,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Hexagon',
    shapeStrength: 0.9,
    shapeScale: 4,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#000000',
    foreground: '#ffffff',
    alpha: 1,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Y',
    channel1: 'Red',
    channel2: 'Green',
    channel3: 'Blue',
    color1: '#ff0000',
    color2: '#00ff00',
    color3: '#0000ff',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  'NUE Syntax': {
    gridType: 'Hexagonal',
    gridSpace: 6,
    gridAngle: 15,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 0.95,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 1,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 1,
    shapeScale: 1.7,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#1e1e1e',
    foreground: '#ffffff',
    alpha: 0.73,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Radius',
    channel1: 'Red',
    channel2: 'Green',
    channel3: 'Blue',
    color1: '#ca1515',
    color2: '#58dc9e',
    color3: '#945fcf',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  Pancy: {
    gridType: 'Hexagonal',
    gridSpace: 9,
    gridAngle: 30,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 0.95,
    sampleClipMin: 0,
    sampleInvert: true,
    sampleSawtooth: 1,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 1,
    shapeScale: 8.7,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#c8bbd7',
    foreground: '#f7f4f2',
    alpha: 0.8,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Radius',
    channel1: 'Cyan',
    channel2: 'Magenta',
    channel3: 'Yellow',
    color1: '#294055',
    color2: '#ff8ce3',
    color3: '#ffe62d',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  Neo: {
    gridType: 'Hexagonal',
    gridSpace: 6,
    gridAngle: 15,
    gridSwirl: 0,
    gridRadius: 0.86,
    sampleClipMax: 0.67,
    sampleClipMin: 0.05,
    sampleInvert: false,
    sampleSawtooth: 3.96,
    sampleTriangleWave: 1,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 1,
    shapeScale: 3.7,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#141414',
    foreground: '#ffffff',
    alpha: 0.66,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Radius',
    channel1: 'Green',
    channel2: 'Luminance',
    channel3: 'Luminance',
    color1: '#ff2a2a',
    color2: '#26e88d',
    color3: '#2f22ff',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  Eros: {
    gridType: 'Radial',
    gridSpace: 8,
    gridAngle: 18,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 0.92,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 1,
    sampleTriangleWave: 5.03,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 1,
    shapeScale: 2,
    shapeAngle: -41,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#000000',
    foreground: '#24fff2',
    alpha: 0.81,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'None',
    channel1: 'Cyan',
    channel2: 'Magenta',
    channel3: 'Yellow',
    color1: '#99c3ff',
    color2: '#d71818',
    color3: '#ffe4b2',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  'Cyber Glitch (Heavy)': {
    gridType: 'Square',
    gridSpace: 4,
    gridAngle: 45,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 0.9,
    sampleClipMin: 0.05,
    sampleInvert: false,
    sampleSawtooth: 8.5,
    sampleTriangleWave: 2.1,
    sampleDepth: 64,
    shapeStyle: 'Square',
    shapeStrength: 0.8,
    shapeScale: 5.5,
    shapeAngle: 90,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Luminance',
    background: '#0b0c10',
    foreground: '#1f2833',
    alpha: 1,
    shade: 0.5,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'X',
    channel1: 'Red',
    channel2: 'Cyan',
    channel3: 'Blue',
    color1: '#ff0055',
    color2: '#00ffcc',
    color3: '#0500ff',
    noiseEnable: true,
    noiseScale: 4.5,
    noiseStrength: 2.5,
    noiseDisplace: 0.85,
    noiseOffset: 15,
    noiseRepeat: 5,
  },
  'NUE Toxic Matrix': {
    gridType: 'Hexagonal',
    gridSpace: 8,
    gridAngle: 90,
    gridSwirl: 0.15,
    gridRadius: 1.2,
    sampleClipMax: 1,
    sampleClipMin: 0.1,
    sampleInvert: false,
    sampleSawtooth: 1.5,
    sampleTriangleWave: 1,
    sampleDepth: 128,
    shapeStyle: 'Incircle (Hexagonal)',
    shapeStrength: 0.5,
    shapeScale: 2.2,
    shapeAngle: 30,
    shapeOutline: true,
    shapeLineWidth: 1.2,
    channel: 'Green',
    background: '#051605',
    foreground: '#00ff66',
    alpha: 0.9,
    shade: 0.2,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Radius',
    channel1: 'Green',
    channel2: 'Luminance',
    channel3: 'None',
    color1: '#39ff14',
    color2: '#003300',
    color3: '#000000',
    noiseEnable: true,
    noiseScale: 1.8,
    noiseStrength: 0.7,
    noiseDisplace: 0.3,
    noiseOffset: 2,
    noiseRepeat: 12,
  },
  'Anarchist Zine': {
    gridType: 'Square',
    gridSpace: 14,
    gridAngle: -12,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 0.75,
    sampleClipMin: 0.25,
    sampleInvert: true,
    sampleSawtooth: 5.0,
    sampleTriangleWave: 4.0,
    sampleDepth: 8,
    shapeStyle: 'Triangle',
    shapeStrength: 1,
    shapeScale: 4.5,
    shapeAngle: 15,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Black',
    background: '#f0ede4',
    foreground: '#111111',
    alpha: 1,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: true,
    sort: 'Y',
    channel1: 'Black',
    channel2: 'Magenta',
    channel3: 'None',
    color1: '#222222',
    color2: '#ff003c',
    color3: '#000000',
    noiseEnable: true,
    noiseScale: 5.0,
    noiseStrength: 3.0,
    noiseDisplace: 0.9,
    noiseOffset: 5,
    noiseRepeat: 20,
  },
  'Analog CRT Distortion': {
    gridType: 'Square',
    gridSpace: 5,
    gridAngle: 0,
    gridSwirl: 0,
    gridRadius: 1,
    sampleClipMax: 1,
    sampleClipMin: 0,
    sampleInvert: false,
    sampleSawtooth: 1,
    sampleTriangleWave: 8.5,
    sampleDepth: 256,
    shapeStyle: 'Square',
    shapeStrength: 0.1,
    shapeScale: 1.1,
    shapeAngle: 0,
    shapeOutline: false,
    shapeLineWidth: 0.5,
    channel: 'Luminance',
    background: '#12041c',
    foreground: '#ffffff',
    alpha: 0.95,
    shade: 0.1,
    original: false,
    transparent: false,
    decompose: true,
    sort: 'Y',
    reverse: false,
    channel1: 'Red',
    channel2: 'Green',
    channel3: 'Blue',
    color1: '#ff004c',
    color2: '#00ff66',
    color3: '#0066ff',
    noiseEnable: true,
    noiseScale: 0.5,
    noiseStrength: 0.4,
    noiseDisplace: 1.2,
    noiseOffset: 45,
    noiseRepeat: 30,
  },
  'Liquid Synthwave': {
    gridType: 'Radial',
    gridSpace: 25,
    gridAngle: 45,
    gridSwirl: 2.4,
    gridRadius: 0.75,
    sampleClipMax: 0.85,
    sampleClipMin: 0.0,
    sampleInvert: false,
    sampleSawtooth: 2.1,
    sampleTriangleWave: 1.8,
    sampleDepth: 256,
    shapeStyle: 'Circle',
    shapeStrength: 0.7,
    shapeScale: 3.2,
    shapeAngle: -25,
    shapeOutline: false,
    shapeLineWidth: 0.75,
    channel: 'Magenta',
    background: '#03001e',
    foreground: '#fdeff9',
    alpha: 0.85,
    shade: 0.3,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'Radius',
    channel1: 'Magenta',
    channel2: 'Cyan',
    channel3: 'Yellow',
    color1: '#ec008c',
    color2: '#00fcff',
    color3: '#ffe600',
    noiseEnable: false,
    noiseScale: 1,
    noiseStrength: 1,
    noiseDisplace: 0.5,
    noiseOffset: 0,
    noiseRepeat: 10,
  },
  'Vaporware Blueprint': {
    gridType: 'Square',
    gridSpace: 30,
    gridAngle: 0,
    gridSwirl: 0,
    gridRadius: 0.5,
    sampleClipMax: 1,
    sampleClipMin: 0.1,
    sampleInvert: false,
    sampleSawtooth: 1,
    sampleTriangleWave: 1,
    sampleDepth: 32,
    shapeStyle: 'Hexagon',
    shapeStrength: 0.2,
    shapeScale: 8.0,
    shapeAngle: 0,
    shapeOutline: true,
    shapeLineWidth: 1.5,
    channel: 'Cyan',
    background: '#001040',
    foreground: '#00ffff',
    alpha: 0.7,
    shade: 0,
    original: false,
    transparent: false,
    decompose: true,
    reverse: false,
    sort: 'None',
    channel1: 'Cyan',
    channel2: 'Magenta',
    channel3: 'None',
    color1: '#00ffff',
    color2: '#ff00ff',
    color3: '#000000',
    noiseEnable: true,
    noiseScale: 8.0,
    noiseStrength: 0.5,
    noiseDisplace: 0.2,
    noiseOffset: 0,
    noiseRepeat: 2,
  },
};

export function mapConfigPresetToParams(
  name: string,
  currentUiMode: UIMode = 'simple',
): HalftoneParams {
  const preset = PRESETS_DATA[name] || PRESETS_DATA['Default'];

  // map gridType
  let gridType: GridType = 'square';
  const rawGrid = (preset.gridType || 'Square').toLowerCase();
  if (rawGrid === 'hexagonal') gridType = 'hexagonal';
  else if (rawGrid === 'radial') gridType = 'radial';
  else if (rawGrid === 'line') gridType = 'line';
  else if (rawGrid === 'ring') gridType = 'ring';

  // map shapeStyle
  let elementShape: ElementShape = 'circle';
  const rawShape = (preset.shapeStyle || 'Circle').toLowerCase();
  if (rawShape === 'square') elementShape = 'square';
  else if (rawShape === 'triangle') elementShape = 'triangle';
  else if (rawShape === 'cross') elementShape = 'cross';
  else if (rawShape === 'line' || rawShape === 'line-width')
    elementShape = 'line-width';
  else if (rawShape === 'hexagon' || rawShape === 'incircle (hexagonal)')
    elementShape = 'hexagon';

  // map sourceChannel
  let sourceChannel: SourceChannel = 'luminance';
  const rawChannel = (preset.channel || 'Black').toLowerCase();
  if (rawChannel === 'red') sourceChannel = 'red';
  else if (rawChannel === 'green') sourceChannel = 'green';
  else if (rawChannel === 'blue') sourceChannel = 'blue';
  else if (rawChannel === 'alpha') sourceChannel = 'alpha';

  // calculate sizes
  const spacing = preset.gridSpace ?? 15;
  const shapeScale = preset.shapeScale ?? 1.0;
  const maxSize = shapeScale * spacing;
  const minSize = 0; // standard halftone minimum size is 0

  return {
    uiMode: currentUiMode,
    fitMode: 'contain',
    resolution: 1000, // standard rendering resolution from the screenshot
    blur: 0,
    gamma: 1.0,
    contrast: 0,
    clampLow: preset.sampleClipMin ?? 0,
    clampHigh: preset.sampleClipMax ?? 1,
    sharpenAmount: 0,

    gridType,
    spacing,
    rotation: preset.gridAngle ?? 0,
    shiftX: 0,
    shiftY: 0,
    aspectRatio: 1.0,
    jitter: 0.0,

    sourceChannel,
    invertSampling: preset.sampleInvert ?? false,
    invertOutput: false,
    channelMode: preset.decompose ? 'per_channel_luminance' : 'luminance',
    transferCurve: 'linear',

    stipplingActive: false,
    stipplingPoints: 35000,
    stipplingDistribution: 'random',

    elementShape,
    minSize,
    maxSize,
    rotationTracking: 'none',
    edgeSmoothing: true,

    paletteMode: preset.original ? 'sampled' : 'monochrome',
    foregroundColor: preset.foreground || '#000000',
    backgroundColor: preset.background || '#ffffff',
    renderMode: preset.original ? 'sampled_original' : 'monochrome',
    blendMode: 'normal',
    selectedPresetId: name,

    // Extends:
    gridSwirl: preset.gridSwirl ?? 0,
    gridRadius: preset.gridRadius ?? 1,
    sampleSawtooth: preset.sampleSawtooth ?? 1,
    sampleTriangleWave: preset.sampleTriangleWave ?? 1,
    sampleDepth: preset.sampleDepth ?? 256,
    shapeStrength: preset.shapeStrength ?? 1,
    shapeScale: shapeScale,
    shapeAngle: preset.shapeAngle ?? 0,
    shapeOutline: preset.shapeOutline ?? false,
    shapeLineWidth: preset.shapeLineWidth ?? 0.75,
    alpha: preset.alpha ?? 1,
    shade: preset.shade ?? 0,
    original: preset.original ?? false,
    transparent: preset.transparent ?? false,
    decompose: preset.decompose ?? false,
    sort: preset.sort ?? 'None',
    reverse: preset.reverse ?? false,
    channel1: preset.channel1 ?? 'None',
    color1: preset.color1 ?? '#000000',
    channel2: preset.channel2 ?? 'None',
    color2: preset.color2 ?? '#ffffff',
    channel3: preset.channel3 ?? 'None',
    color3: preset.color3 ?? '#7f7f7f',
    noiseEnable: preset.noiseEnable ?? false,
    noiseScale: preset.noiseScale ?? 1,
    noiseStrength: preset.noiseStrength ?? 1,
    noiseDisplace: preset.noiseDisplace ?? 0.5,
    noiseOffset: preset.noiseOffset ?? 0,
    noiseRepeat: preset.noiseRepeat ?? 10,
  };
}

export interface AdvancedHalftonePreset {
  id: string;
  name: string;
  description: string;

  // Canvas Pre-Processing
  canvas: {
    baseResolution: number; // 256 to 4096
    blurRadius: number; // Gaussian kernel footprint (0 to 50px)
    gammaCorrection: number; // Contrast midpoint curve normalization (0.1 to 3.0)
    clamp: { min: number; max: number }; // Low/High threshold clipping bounds (0.0 to 1.0)
    sharpenAmount: number; // Pre-pass high-pass filter weight (0.0 to 2.0)
  };

  // Advanced Grid Geometry
  grid: {
    type: 'square' | 'hexagonal' | 'radial' | 'line' | 'stochastic';
    spacing: number; // Node interval grid pixel space
    angle: number; // Rotation offset matrix (-180 to 180)
    aspectRatio: number; // Compresses grid axis (0.5 for squished dots, 1.0 uniform)
    jitter: number; // Randomized position offset threshold (0.0 to 1.0)
    stochasticDensity: number; // For non-grid stippling layouts (points per unit space)
  };

  // Multi-Channel Sampling & Vector Interpolation
  sampling: {
    channelMode: 'luminance' | 'cmyk' | 'rgb_split' | 'per_channel_luminance';
    invertSource: boolean;
    clipping: { min: number; max: number }; // Prevents dots from reaching zero or overflowing overlap
    transferCurve: 'linear' | 'exponential' | 'sigmoid' | 'step';
  };

  // Vector Glyph Properties
  shape: {
    style: 'circle' | 'square' | 'triangle' | 'cross' | 'line';
    maxScale: number; // Peak expansion factor of vector glyphs
    minScale: number; // Lowest cutoff floor factor before discarding point entirely
    rotationTracking: 'none' | 'brightness' | 'radial_center'; // Dynamic shape rotation vector
  };

  // Post-Process Composite Color Palette
  colors: {
    renderMode: 'monochrome' | 'duotone' | 'sampled_original' | 'cmyk_screen';
    foreground: string; // Hex color string (if monochrome/duotone)
    background: string; // Hex color string
    blendMode: 'normal' | 'multiply' | 'screen' | 'overlay';
  };
}

export const ADVANCED_PRESETS: AdvancedHalftonePreset[] = [
  {
    id: 'nue-syntax-pro',
    name: 'Nue Syntax Pro (Enhanced Multi-Tone)',
    description:
      'Optimized for high density, rich dark tones, and clean geometric distribution.',
    canvas: {
      baseResolution: 1024,
      blurRadius: 5,
      gammaCorrection: 1.0,
      clamp: { min: 0.05, max: 0.95 },
      sharpenAmount: 0.0,
    },
    grid: {
      type: 'hexagonal',
      spacing: 6,
      angle: 15,
      aspectRatio: 1.0,
      jitter: 0.0,
      stochasticDensity: 35000,
    },
    sampling: {
      channelMode: 'luminance',
      invertSource: false,
      clipping: { min: 0.0, max: 0.95 },
      transferCurve: 'sigmoid',
    },
    shape: {
      style: 'circle',
      maxScale: 1.7,
      minScale: 0.1,
      rotationTracking: 'none',
    },
    colors: {
      renderMode: 'sampled_original',
      foreground: '#000000',
      background: '#121214',
      blendMode: 'normal',
    },
  },
];

export function mapPresetToParams(
  preset: AdvancedHalftonePreset,
  currentUiMode: UIMode = 'simple',
): HalftoneParams {
  const mapped = mapConfigPresetToParams('Default', currentUiMode);
  return {
    ...mapped,
    uiMode: currentUiMode,
    resolution: preset.canvas.baseResolution,
    blur: preset.canvas.blurRadius,
    gamma: preset.canvas.gammaCorrection,
    clampLow: preset.canvas.clamp.min,
    clampHigh: preset.canvas.clamp.max,
    sharpenAmount: preset.canvas.sharpenAmount,
    gridType: preset.grid.type === 'stochastic' ? 'square' : preset.grid.type,
    spacing: preset.grid.spacing,
    rotation: preset.grid.angle,
    aspectRatio: preset.grid.aspectRatio,
    jitter: preset.grid.jitter,
    sourceChannel:
      preset.sampling.channelMode === 'cmyk' ||
      preset.sampling.channelMode === 'per_channel_luminance'
        ? 'luminance'
        : preset.sampling.channelMode === 'rgb_split'
          ? 'red'
          : 'luminance',
    invertSampling: preset.sampling.invertSource,
    stipplingActive: preset.grid.type === 'stochastic',
    stipplingPoints: preset.grid.stochasticDensity,
    stipplingDistribution:
      preset.grid.type === 'stochastic' ? 'voronoi' : 'random',
    elementShape:
      preset.shape.style === 'line'
        ? 'line-width'
        : (preset.shape.style as any),
    minSize: preset.shape.minScale * preset.grid.spacing,
    maxSize: preset.shape.maxScale * preset.grid.spacing,
    paletteMode:
      preset.colors.renderMode === 'sampled_original'
        ? 'sampled'
        : preset.colors.renderMode === 'duotone'
          ? 'duotone'
          : 'monochrome',
    foregroundColor: preset.colors.foreground || '#000000',
    backgroundColor: preset.colors.background,
    channelMode: preset.sampling.channelMode,
    transferCurve: preset.sampling.transferCurve,
    rotationTracking: preset.shape.rotationTracking,
    renderMode: preset.colors.renderMode,
    blendMode: preset.colors.blendMode,
    selectedPresetId: preset.id,
  };
}

export interface BatchImage {
  name: string;
  src: string;
  img: HTMLImageElement;
}

export type AnimatableParam =
  | 'spacing'
  | 'rotation'
  | 'contrast'
  | 'gamma'
  | 'blur'
  | 'stipplingPoints'
  | 'maxSize'
  | 'shiftX';

export interface GifEngineParams {
  targetParam: AnimatableParam;
  startValue: number;
  endValue: number;
  frameCount: number;
  fps: number;
}

export const DEFAULT_PARAMS: HalftoneParams = mapConfigPresetToParams(
  'Default',
  'simple',
);

export const DEFAULT_GIF_PARAMS: GifEngineParams = {
  targetParam: 'rotation',
  startValue: 0,
  endValue: 90,
  frameCount: 16,
  fps: 12,
};
