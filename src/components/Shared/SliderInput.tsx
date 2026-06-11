/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface SliderInputProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
  onCommit?: (val: number) => void;
  icon?: React.ReactNode;
}

export const SliderInput: React.FC<SliderInputProps> = ({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  onCommit,
  icon,
}) => {
  return (
    <div
      className="flex flex-col space-y-1.5 py-1"
      id={`slider-container-${id}`}
    >
      <div className="flex justify-between items-center text-xs font-medium text-slate-400">
        <span className="flex items-center gap-1.5 font-sans">
          {icon && <span className="text-slate-400">{icon}</span>}
          {label}
        </span>
        <span className="font-mono bg-slate-900/60 border border-slate-800/80 text-indigo-400 px-1.5 py-0.5 rounded text-[10px] tracking-wide">
          {value.toFixed(
            step >= 0.1 && step < 1 ? 1 : step >= 0.01 && step < 0.1 ? 2 : 0,
          )}
          {unit}
        </span>
      </div>
      <div className="flex items-center space-x-3">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          onMouseUp={(e) =>
            onCommit &&
            onCommit(parseFloat((e.target as HTMLInputElement).value))
          }
          onTouchEnd={(e) =>
            onCommit &&
            onCommit(parseFloat((e.target as HTMLInputElement).value))
          }
          className="w-full h-1 bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
        />
      </div>
    </div>
  );
};
