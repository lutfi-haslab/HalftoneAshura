/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HalftoneParams, SourceChannel } from '../../types';
import { SliderInput } from '../Shared/SliderInput';

interface SamplingSettingsProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onCommit?: (updated: Partial<HalftoneParams>) => void;
}

export const SamplingSettings: React.FC<SamplingSettingsProps> = ({
  params,
  onChange,
  onCommit,
}) => {
  return (
    <div className="space-y-4" id="sampling-settings-panel">
      {/* Source Channel selection */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="source-channel"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Source Sampling Channel
        </label>
        <select
          id="source-channel"
          value={params.sourceChannel}
          onChange={(e) => {
            onChange({ sourceChannel: e.target.value as SourceChannel });
            onCommit?.({ sourceChannel: e.target.value as SourceChannel });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="luminance" className="bg-slate-900">
            Luminance (Grayscale intensity)
          </option>
          <option value="red" className="bg-slate-900">
            Red Channel
          </option>
          <option value="green" className="bg-slate-900">
            Green Channel
          </option>
          <option value="blue" className="bg-slate-900">
            Blue Channel
          </option>
          <option value="alpha" className="bg-slate-900">
            Alpha (Opacity masking)
          </option>
        </select>
      </div>

      {/* Advanced Channel Mode selection */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="channel-mode"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Color Channel Split Mode
        </label>
        <select
          id="channel-mode"
          value={params.channelMode}
          onChange={(e) => {
            onChange({ channelMode: e.target.value as any });
            onCommit?.({ channelMode: e.target.value as any });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="luminance" className="bg-slate-900">
            Single Channel Luminance
          </option>
          <option value="cmyk" className="bg-slate-900">
            CMYK Press Split Separation
          </option>
          <option value="rgb_split" className="bg-slate-900">
            RGB Screen Color Sep
          </option>
          <option value="per_channel_luminance" className="bg-slate-900">
            Per Channel Luminance
          </option>
        </select>
      </div>

      {/* Advanced Transfer Curve selection */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="transfer-curve"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Response Transfer Curve
        </label>
        <select
          id="transfer-curve"
          value={params.transferCurve}
          onChange={(e) => {
            onChange({ transferCurve: e.target.value as any });
            onCommit?.({ transferCurve: e.target.value as any });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="linear" className="bg-slate-900">
            Linear (Direct Mapping)
          </option>
          <option value="exponential" className="bg-slate-900">
            Exponential (High Contrast Shadows)
          </option>
          <option value="sigmoid" className="bg-slate-900">
            Sigmoid (Smooth Midtones S-Curve)
          </option>
          <option value="step" className="bg-slate-900">
            Discrete Binary Steps
          </option>
        </select>
      </div>

      {/* Invert Options */}
      <div
        className="flex flex-col space-y-3 pt-1"
        id="invert-toggles-container"
      >
        <div className="flex items-center justify-between">
          <label
            htmlFor="invert-sampling"
            className="text-xs font-semibold text-slate-400 font-sans cursor-pointer"
          >
            Invert Input Channel Scaling
          </label>
          <button
            id="invert-sampling"
            type="button"
            onClick={() => {
              onChange({ invertSampling: !params.invertSampling });
              onCommit?.({ invertSampling: !params.invertSampling });
            }}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              params.invertSampling ? 'bg-indigo-600' : 'bg-slate-800'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                params.invertSampling ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <label
            htmlFor="invert-output"
            className="text-xs font-semibold text-slate-400 font-sans cursor-pointer"
          >
            Invert Foreground / Background Output
          </label>
          <button
            id="invert-output"
            type="button"
            onClick={() => {
              onChange({ invertOutput: !params.invertOutput });
              onCommit?.({ invertOutput: !params.invertOutput });
            }}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              params.invertOutput ? 'bg-indigo-600' : 'bg-slate-800'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                params.invertOutput ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Wave function frequency modulations */}
      <div className="pt-2.5 border-t border-slate-800 space-y-2">
        <SliderInput
          id="sampleSawtooth"
          label="Sawtooth Wave Modulation"
          value={params.sampleSawtooth ?? 1.0}
          min={1.0}
          max={10.0}
          step={0.05}
          unit=""
          onChange={(val) => onChange({ sampleSawtooth: val })}
          onCommit={(val) => onCommit?.({ sampleSawtooth: val })}
        />

        <SliderInput
          id="sampleTriangleWave"
          label="Triangle Wave Modulation"
          value={params.sampleTriangleWave ?? 1.0}
          min={1.0}
          max={10.0}
          step={0.05}
          unit=""
          onChange={(val) => onChange({ sampleTriangleWave: val })}
          onCommit={(val) => onCommit?.({ sampleTriangleWave: val })}
        />
      </div>
    </div>
  );
};
