/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HalftoneParams, DistributionType } from '../../types';
import { SliderInput } from '../Shared/SliderInput';

interface StipplingSettingsProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onCommit?: (updated: Partial<HalftoneParams>) => void;
}

export const StipplingSettings: React.FC<StipplingSettingsProps> = ({
  params,
  onChange,
  onCommit,
}) => {
  return (
    <div className="space-y-4" id="stippling-settings-panel">
      {/* Activate Stochastic Stippling toggle */}
      <div className="flex items-center justify-between py-1 border-b border-slate-800 pb-2.5">
        <div className="flex flex-col">
          <label
            htmlFor="stippling-active"
            className="text-xs font-semibold text-slate-300 cursor-pointer"
          >
            Activate Stippling Mode
          </label>
          <span className="text-[10px] text-slate-505 mt-0.5">
            Replaces regular grids with stochastic spacing
          </span>
        </div>
        <button
          id="stippling-active"
          type="button"
          onClick={() => {
            onChange({ stipplingActive: !params.stipplingActive });
            onCommit?.({ stipplingActive: !params.stipplingActive });
          }}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            params.stipplingActive ? 'bg-indigo-600' : 'bg-slate-800'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              params.stipplingActive ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {params.stipplingActive && (
        <div
          className="space-y-4 pt-1 animate-fade-in"
          id="stippling-active-controls"
        >
          {/* Distribution Mode selection */}
          <div className="flex flex-col space-y-1">
            <label
              htmlFor="stippling-distribution"
              className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
            >
              Distribution Pattern
            </label>
            <select
              id="stippling-distribution"
              value={params.stipplingDistribution}
              onChange={(e) => {
                onChange({
                  stipplingDistribution: e.target.value as DistributionType,
                });
                onCommit?.({
                  stipplingDistribution: e.target.value as DistributionType,
                });
              }}
              className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
            >
              <option value="voronoi" className="bg-slate-900">
                Blue Noise / Fibonnaci Spiral
              </option>
              <option value="ordered" className="bg-slate-900">
                Ordered Jittered Lattice
              </option>
              <option value="random" className="bg-slate-900">
                Pure Random Noise
              </option>
            </select>
          </div>

          <SliderInput
            id="stippling-points"
            label="Total Point Density"
            value={params.stipplingPoints}
            min={1000}
            max={30000}
            step={500}
            unit=" pts"
            onChange={(val) => onChange({ stipplingPoints: val })}
            onCommit={(val) => onCommit?.({ stipplingPoints: val })}
          />
        </div>
      )}
    </div>
  );
};
