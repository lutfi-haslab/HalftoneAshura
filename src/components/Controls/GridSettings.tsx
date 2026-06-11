/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HalftoneParams, GridType } from '../../types';
import { SliderInput } from '../Shared/SliderInput';
import { IconLayoutGrid } from '@tabler/icons-react';

interface GridSettingsProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onCommit?: (updated: Partial<HalftoneParams>) => void;
}

export const GridSettings: React.FC<GridSettingsProps> = ({
  params,
  onChange,
  onCommit,
}) => {
  return (
    <div className="space-y-4" id="grid-settings-panel">
      {/* Grid Type selection */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="grid-type"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Grid Form Mode
        </label>
        <select
          id="grid-type"
          value={params.gridType}
          onChange={(e) => {
            onChange({ gridType: e.target.value as GridType });
            onCommit?.({ gridType: e.target.value as GridType });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="square" className="bg-slate-900">
            Square Grid
          </option>
          <option value="hexagonal" className="bg-slate-900">
            Hexagonal (Honeycomb)
          </option>
          <option value="radial" className="bg-slate-900">
            Radial Screen
          </option>
          <option value="line" className="bg-slate-900">
            Line Screen (Engraving)
          </option>
          <option value="ring" className="bg-slate-900">
            Spiral Loop Screen
          </option>
        </select>
      </div>

      <SliderInput
        id="grid-spacing"
        label="Grid Node Spacing"
        value={params.spacing}
        min={4}
        max={80}
        step={1}
        unit="px"
        onChange={(val) => onChange({ spacing: val })}
        onCommit={(val) => onCommit?.({ spacing: val })}
        icon={<IconLayoutGrid size={14} />}
      />

      <SliderInput
        id="grid-rotation"
        label="Coordinate Rotation"
        value={params.rotation}
        min={-180}
        max={180}
        step={1}
        unit="°"
        onChange={(val) => onChange({ rotation: val })}
        onCommit={(val) => onCommit?.({ rotation: val })}
        icon={<IconLayoutGrid size={14} />}
      />

      <div className="grid grid-cols-2 gap-2" id="grid-shifts-controls">
        <SliderInput
          id="shiftX"
          label="Shift Align X"
          value={params.shiftX}
          min={-50}
          max={50}
          step={1}
          unit="px"
          onChange={(val) => onChange({ shiftX: val })}
          onCommit={(val) => onCommit?.({ shiftX: val })}
        />
        <SliderInput
          id="shiftY"
          label="Shift Align Y"
          value={params.shiftY}
          min={-50}
          max={50}
          step={1}
          unit="px"
          onChange={(val) => onChange({ shiftY: val })}
          onCommit={(val) => onCommit?.({ shiftY: val })}
        />
      </div>

      <SliderInput
        id="aspectRatio"
        label="Aspect Ratio (Compress Axis)"
        value={params.aspectRatio}
        min={0.5}
        max={2.0}
        step={0.05}
        unit=""
        onChange={(val) => onChange({ aspectRatio: val })}
        onCommit={(val) => onCommit?.({ aspectRatio: val })}
        icon={<IconLayoutGrid size={14} />}
      />

      <SliderInput
        id="jitter"
        label="Deterministic Node Jitter"
        value={params.jitter}
        min={0.0}
        max={1.0}
        step={0.05}
        unit=""
        onChange={(val) => onChange({ jitter: val })}
        onCommit={(val) => onCommit?.({ jitter: val })}
        icon={<IconLayoutGrid size={14} />}
      />

      <SliderInput
        id="gridRadius"
        label="Grid Circular Radius Crop"
        value={params.gridRadius ?? 1.0}
        min={0.1}
        max={2.0}
        step={0.02}
        unit=""
        onChange={(val) => onChange({ gridRadius: val })}
        onCommit={(val) => onCommit?.({ gridRadius: val })}
        icon={<IconLayoutGrid size={14} />}
      />

      <SliderInput
        id="gridSwirl"
        label="Swirl Spatial Distortion"
        value={params.gridSwirl ?? 0.0}
        min={-4.0}
        max={4.0}
        step={0.05}
        unit="rad"
        onChange={(val) => onChange({ gridSwirl: val })}
        onCommit={(val) => onCommit?.({ gridSwirl: val })}
        icon={<IconLayoutGrid size={14} />}
      />
    </div>
  );
};
