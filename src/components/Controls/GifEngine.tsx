/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  GifEngineParams,
  AnimatableParam,
  DEFAULT_GIF_PARAMS,
} from '../../types';
import { SliderInput } from '../Shared/SliderInput';
import { IconMovie, IconSettings, IconLoader2 } from '@tabler/icons-react';

interface GifEngineProps {
  gifParams: GifEngineParams;
  onGifParamsChange: (updated: Partial<GifEngineParams>) => void;
  onCompileTrigger: () => void;
  isCompiling: boolean;
  compileProgress: number;
  compileStatusMessage: string;
}

const ANIMATABLE_OPTIONS: {
  value: AnimatableParam;
  label: string;
  min: number;
  max: number;
  unit: string;
}[] = [
  {
    value: 'rotation',
    label: 'Grid Rotation Angle',
    min: -180,
    max: 180,
    unit: '°',
  },
  { value: 'spacing', label: 'Grid Node Spacing', min: 4, max: 40, unit: 'px' },
  { value: 'contrast', label: 'Contrast Boost', min: -100, max: 100, unit: '' },
  { value: 'gamma', label: 'Gamma Curve', min: 0.1, max: 3.0, unit: '' },
  { value: 'blur', label: 'Gaussian Blur', min: 0, max: 30, unit: 'px' },
  { value: 'maxSize', label: 'Element Max Size', min: 2, max: 30, unit: 'px' },
  {
    value: 'stipplingPoints',
    label: 'Stippling Point Density',
    min: 1000,
    max: 20000,
    unit: ' pts',
  },
  {
    value: 'shiftX',
    label: 'Shift Translate X',
    min: -40,
    max: 40,
    unit: 'px',
  },
];

export const GifEngine: React.FC<GifEngineProps> = ({
  gifParams,
  onGifParamsChange,
  onCompileTrigger,
  isCompiling,
  compileProgress,
  compileStatusMessage,
}) => {
  const selectedConfig =
    ANIMATABLE_OPTIONS.find((opt) => opt.value === gifParams.targetParam) ||
    ANIMATABLE_OPTIONS[0];

  return (
    <div className="space-y-4" id="gif-animator-panel">
      {/* Parameter selection dropdown */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="gif-target-param"
          className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
        >
          Target Parameter Sliders
        </label>
        <select
          id="gif-target-param"
          value={gifParams.targetParam}
          onChange={(e) => {
            const val = e.target.value as AnimatableParam;
            const config =
              ANIMATABLE_OPTIONS.find((opt) => opt.value === val) ||
              ANIMATABLE_OPTIONS[0];
            onGifParamsChange({
              targetParam: val,
              startValue: config.min,
              endValue: config.max,
            });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-orange-500/50 w-full cursor-pointer"
        >
          {ANIMATABLE_OPTIONS.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-slate-900 text-slate-200"
            >
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Keyframe Bounds sliders */}
      <div
        className="space-y-3 bg-slate-950/20 p-2.5 rounded-lg border border-slate-800"
        id="keyframe-bounds-container"
      >
        <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">
          Keyframe Boundary Range
        </span>

        <SliderInput
          id="startValue"
          label="Start Value"
          value={gifParams.startValue}
          min={selectedConfig.min}
          max={selectedConfig.max}
          step={selectedConfig.value === 'gamma' ? 0.1 : 1}
          unit={selectedConfig.unit}
          onChange={(val) => onGifParamsChange({ startValue: val })}
        />

        <SliderInput
          id="endValue"
          label="End Value"
          value={gifParams.endValue}
          min={selectedConfig.min}
          max={selectedConfig.max}
          step={selectedConfig.value === 'gamma' ? 0.1 : 1}
          unit={selectedConfig.unit}
          onChange={(val) => onGifParamsChange({ endValue: val })}
        />
      </div>

      {/* Frame Counts & Delay Speed parameters */}
      <div className="space-y-3" id="sequence-definitions-container">
        <SliderInput
          id="frame-count"
          label="Interpolated Step Count"
          value={gifParams.frameCount}
          min={8}
          max={32}
          step={2}
          unit=" frames"
          onChange={(val) => onGifParamsChange({ frameCount: val })}
        />

        <SliderInput
          id="delay-fps"
          label="Framerate Speed"
          value={gifParams.fps}
          min={4}
          max={24}
          step={1}
          unit=" fps"
          onChange={(val) => onGifParamsChange({ fps: val })}
        />
      </div>

      {/* Playback Delay info calculation */}
      <div className="text-[10px] text-slate-350 bg-orange-950/10 p-2.5 border border-dashed border-orange-950/30 rounded space-y-1">
        <div className="flex justify-between">
          <span>Delay per frame:</span>
          <span className="font-mono text-orange-400">
            {Math.round(1000 / gifParams.fps)} ms
          </span>
        </div>
        <div className="flex justify-between">
          <span>Animation loop duration:</span>
          <span className="font-mono text-orange-400">
            {(gifParams.frameCount / gifParams.fps).toFixed(1)} seconds
          </span>
        </div>
      </div>

      {/* Action Trigger Button */}
      <button
        type="button"
        disabled={isCompiling}
        onClick={onCompileTrigger}
        className={`w-full py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer ${
          isCompiling
            ? 'bg-orange-950/20 text-orange-500/50 border border-orange-950/40 cursor-not-allowed'
            : 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 border border-orange-500/20'
        }`}
        id="compile-gif-action-button"
      >
        {isCompiling ? (
          <>
            <IconLoader2 size={16} className="animate-spin text-orange-400" />
            <span>Processing frames...</span>
          </>
        ) : (
          <>
            <IconMovie size={16} />
            <span>Compile Animated GIF</span>
          </>
        )}
      </button>

      {/* Progress display during compiling states */}
      {isCompiling && (
        <div className="space-y-1.5" id="compile-progress-bar">
          <div className="flex justify-between text-[10px] font-bold text-orange-500">
            <span>{compileStatusMessage}</span>
            <span>{compileProgress}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-orange-500 h-1.5 rounded-full transition-all duration-150"
              style={{ width: `${compileProgress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
