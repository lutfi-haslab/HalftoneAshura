/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HalftoneParams, FitMode } from '../../types';
import { SliderInput } from '../Shared/SliderInput';
import { IconAdjustmentsHorizontal } from '@tabler/icons-react';

interface CanvasAdjustmentsProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onCommit?: (updated: Partial<HalftoneParams>) => void;
}

export const CanvasAdjustments: React.FC<CanvasAdjustmentsProps> = ({
  params,
  onChange,
  onCommit,
}) => {
  return (
    <div className="space-y-4" id="canvas-adjustments-panel">
      {/* Fit Mode selection */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="fit-mode"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Fit Mode
        </label>
        <select
          id="fit-mode"
          value={params.fitMode}
          onChange={(e) => {
            onChange({ fitMode: e.target.value as FitMode });
            onCommit?.({ fitMode: e.target.value as FitMode });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="contain" className="bg-slate-900">
            Contain (Keep Ratio)
          </option>
          <option value="cover" className="bg-slate-900">
            Cover (Fill Viewport)
          </option>
          <option value="fit-square" className="bg-slate-900">
            Fit to Square
          </option>
          <option value="original" className="bg-slate-900">
            Original Aspect Bounds
          </option>
        </select>
      </div>

      {/* Sliders */}
      <SliderInput
        id="resolution"
        label="Base Resolution"
        value={params.resolution}
        min={256}
        max={2048}
        step={1}
        unit="px"
        onChange={(val) => onChange({ resolution: val })}
        onCommit={(val) => onCommit?.({ resolution: val })}
        icon={<IconAdjustmentsHorizontal size={14} />}
      />

      <SliderInput
        id="blur"
        label="Pre-process Blur"
        value={params.blur}
        min={0}
        max={40}
        step={1}
        unit="px"
        onChange={(val) => onChange({ blur: val })}
        onCommit={(val) => onCommit?.({ blur: val })}
        icon={<IconAdjustmentsHorizontal size={14} />}
      />

      <SliderInput
        id="contrast"
        label="Contrast Boost"
        value={params.contrast}
        min={-100}
        max={100}
        step={1}
        unit=""
        onChange={(val) => onChange({ contrast: val })}
        onCommit={(val) => onCommit?.({ contrast: val })}
        icon={<IconAdjustmentsHorizontal size={14} />}
      />

      <SliderInput
        id="gamma"
        label="Gamma (Midtone Expansion)"
        value={params.gamma}
        min={0.1}
        max={3.0}
        step={0.1}
        unit=""
        onChange={(val) => onChange({ gamma: val })}
        onCommit={(val) => onCommit?.({ gamma: val })}
        icon={<IconAdjustmentsHorizontal size={14} />}
      />

      <div className="grid grid-cols-2 gap-2" id="clamping-dual-controls">
        <SliderInput
          id="clampLow"
          label="Clamp (Min)"
          value={params.clampLow}
          min={0.0}
          max={1.0}
          step={0.05}
          unit=""
          onChange={(val) => onChange({ clampLow: val })}
          onCommit={(val) => onCommit?.({ clampLow: val })}
        />
        <SliderInput
          id="clampHigh"
          label="Clamp (Max)"
          value={params.clampHigh}
          min={0.0}
          max={1.0}
          step={0.05}
          unit=""
          onChange={(val) => onChange({ clampHigh: val })}
          onCommit={(val) => onCommit?.({ clampHigh: val })}
        />
      </div>

      <SliderInput
        id="sharpenAmount"
        label="High-Pass Edge Sharpening"
        value={params.sharpenAmount}
        min={0.0}
        max={2.0}
        step={0.05}
        unit=""
        onChange={(val) => onChange({ sharpenAmount: val })}
        onCommit={(val) => onCommit?.({ sharpenAmount: val })}
        icon={<IconAdjustmentsHorizontal size={14} />}
      />
    </div>
  );
};
