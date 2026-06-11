/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HalftoneParams, ElementShape } from '../../types';
import { SliderInput } from '../Shared/SliderInput';

interface DotLineGeometryProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onCommit?: (updated: Partial<HalftoneParams>) => void;
}

export const DotLineGeometry: React.FC<DotLineGeometryProps> = ({
  params,
  onChange,
  onCommit,
}) => {
  return (
    <div className="space-y-4" id="dot-line-geometry-panel">
      {/* Element Shape selection */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="element-shape"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Vector Element Shape
        </label>
        <select
          id="element-shape"
          value={params.elementShape}
          onChange={(e) => {
            onChange({ elementShape: e.target.value as ElementShape });
            onCommit?.({ elementShape: e.target.value as ElementShape });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="circle" className="bg-slate-900">
            Dots (Perfect Circle)
          </option>
          <option value="square" className="bg-slate-900">
            Squares (Modern Block)
          </option>
          <option value="triangle" className="bg-slate-900">
            Triangles (Sharp Delta)
          </option>
          <option value="hexagon" className="bg-slate-900">
            Hexagons (Honeycomb Block)
          </option>
          <option value="cross" className="bg-slate-900">
            Crosses (Retro Grid)
          </option>
          <option value="line-width" className="bg-slate-900">
            Engraving Line Screen
          </option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2" id="size-bounds-sliders">
        <SliderInput
          id="minSize"
          label="Min Size"
          value={params.minSize}
          min={0}
          max={40}
          step={1}
          unit="px"
          onChange={(val) => onChange({ minSize: val })}
          onCommit={(val) => onCommit?.({ minSize: val })}
        />
        <SliderInput
          id="maxSize"
          label="Max Size"
          value={params.maxSize}
          min={0}
          max={40}
          step={1}
          unit="px"
          onChange={(val) => onChange({ maxSize: val })}
          onCommit={(val) => onCommit?.({ maxSize: val })}
        />
      </div>

      {/* Rotation Vector Tracking Mode */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="rotation-tracking"
          className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
        >
          Rotation Angle Tracking
        </label>
        <select
          id="rotation-tracking"
          value={params.rotationTracking}
          onChange={(e) => {
            onChange({ rotationTracking: e.target.value as any });
            onCommit?.({ rotationTracking: e.target.value as any });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="none" className="bg-slate-900">
            None (Static Grid Alignment)
          </option>
          <option value="brightness" className="bg-slate-900">
            Twist by Luminosity Intensity
          </option>
          <option value="radial_center" className="bg-slate-900">
            Radial (Point Towards Center)
          </option>
        </select>
      </div>

      {/* Edge Smoothing Sub-pixels Toggle */}
      <div className="flex items-center justify-between py-1 border-t border-slate-800 pt-2.5">
        <div className="flex flex-col">
          <label
            htmlFor="edge-smoothing"
            className="text-xs font-semibold text-slate-300 cursor-pointer"
          >
            Anti-alias Sub-pixels
          </label>
          <span className="text-[10px] text-slate-505 mt-0.5">
            Smooth clipping edge borders
          </span>
        </div>
        <button
          id="edge-smoothing"
          type="button"
          onClick={() => {
            onChange({ edgeSmoothing: !params.edgeSmoothing });
            onCommit?.({ edgeSmoothing: !params.edgeSmoothing });
          }}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            params.edgeSmoothing ? 'bg-indigo-600' : 'bg-slate-800'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              params.edgeSmoothing ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Shape Outline Toggles & Sizing */}
      <div className="flex items-center justify-between py-1 border-t border-slate-800 pt-2.5">
        <div className="flex flex-col">
          <label
            htmlFor="shape-outline"
            className="text-xs font-semibold text-slate-300 cursor-pointer"
          >
            Draw Outline Only
          </label>
          <span className="text-[10px] text-slate-505 mt-0.5">
            Stroke outline instead of solid fill
          </span>
        </div>
        <button
          id="shape-outline"
          type="button"
          onClick={() => {
            onChange({ shapeOutline: !params.shapeOutline });
            onCommit?.({ shapeOutline: !params.shapeOutline });
          }}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            params.shapeOutline ? 'bg-indigo-600' : 'bg-slate-800'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              params.shapeOutline ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {params.shapeOutline && (
        <SliderInput
          id="shapeLineWidth"
          label="Outline Stroke Width"
          value={params.shapeLineWidth ?? 0.75}
          min={0.1}
          max={6.0}
          step={0.05}
          unit="px"
          onChange={(val) => onChange({ shapeLineWidth: val })}
          onCommit={(val) => onCommit?.({ shapeLineWidth: val })}
        />
      )}
    </div>
  );
};
