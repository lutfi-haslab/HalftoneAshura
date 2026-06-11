/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HalftoneParams, PaletteMode, PRESETS_DATA } from '../../types';
import { SliderInput } from '../Shared/SliderInput';
import { IconPalette } from '@tabler/icons-react';

interface ColorPaletteProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onCommit?: (updated: Partial<HalftoneParams>) => void;
}

const PALETTE_PRESETS = [
  { name: 'Classic Ink', fg: '#000000', bg: '#ffffff' },
  { name: 'Ashura Obsidian', fg: '#ef4444', bg: '#0b0f19' }, // deep dark + red
  { name: 'Matrix Green', fg: '#22c55e', bg: '#052e16' }, // green + dark forest
  { name: 'Cyber Neon', fg: '#ff007f', bg: '#03001e' }, // deep neon purple + pink
  { name: 'Warm Cream', fg: '#1e0f0f', bg: '#fbf8eb' }, // warm dark brown + paper cream
  { name: 'Cyan Duotone', fg: '#0891b2', bg: '#ecfeff' }, // cyan + ice blue
];

export const ColorPalette: React.FC<ColorPaletteProps> = ({
  params,
  onChange,
  onCommit,
}) => {
  return (
    <div className="space-y-4" id="color-palette-panel">
      {/* Palette Mode selection */}
      <div className="flex flex-col space-y-1">
        <label
          htmlFor="palette-mode"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Color System Mode
        </label>
        <select
          id="palette-mode"
          value={params.paletteMode}
          onChange={(e) => {
            onChange({ paletteMode: e.target.value as PaletteMode });
            onCommit?.({ paletteMode: e.target.value as PaletteMode });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="monochrome" className="bg-slate-900">
            Grayscale / Monochrome
          </option>
          <option value="duotone" className="bg-slate-900">
            Custom Duotone Pair
          </option>
          <option value="sampled" className="bg-slate-900">
            Multi-color (Sampled from image)
          </option>
        </select>
      </div>

      {params.paletteMode !== 'sampled' && (
        <div
          className="space-y-3.5 pt-1 border-t border-slate-800"
          id="color-pickers-container"
        >
          <div className="grid grid-cols-2 gap-3.5">
            {/* Foreground */}
            <div className="flex flex-col space-y-1">
              <label
                htmlFor="foreground-color"
                className="text-[11px] font-semibold text-slate-400 flex items-center gap-1"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-slate-800"
                  style={{ backgroundColor: params.foregroundColor }}
                />
                Foreground Ink
              </label>
              <div className="flex items-center space-x-1.5">
                <input
                  id="foreground-color"
                  type="color"
                  value={params.foregroundColor}
                  onChange={(e) => {
                    onChange({ foregroundColor: e.target.value });
                  }}
                  onBlur={(e) => {
                    onCommit?.({ foregroundColor: e.target.value });
                  }}
                  className="w-8 h-8 rounded border border-slate-800 cursor-pointer bg-transparent p-0"
                />
                <input
                  type="text"
                  value={params.foregroundColor}
                  onChange={(e) =>
                    onChange({ foregroundColor: e.target.value })
                  }
                  onBlur={(e) =>
                    onCommit?.({ foregroundColor: e.target.value })
                  }
                  placeholder="#000000"
                  className="w-full text-xs font-mono uppercase bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                />
              </div>
            </div>

            {/* Background */}
            <div className="flex flex-col space-y-1">
              <label
                htmlFor="background-color"
                className="text-[11px] font-semibold text-slate-400 flex items-center gap-1"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-slate-800"
                  style={{ backgroundColor: params.backgroundColor }}
                />
                Background
              </label>
              <div className="flex items-center space-x-1.5">
                <input
                  id="background-color"
                  type="color"
                  value={params.backgroundColor}
                  onChange={(e) => {
                    onChange({ backgroundColor: e.target.value });
                  }}
                  onBlur={(e) => {
                    onCommit?.({ backgroundColor: e.target.value });
                  }}
                  className="w-8 h-8 rounded border border-slate-800 cursor-pointer bg-transparent p-0"
                />
                <input
                  type="text"
                  value={params.backgroundColor}
                  onChange={(e) =>
                    onChange({ backgroundColor: e.target.value })
                  }
                  onBlur={(e) =>
                    onCommit?.({ backgroundColor: e.target.value })
                  }
                  placeholder="#ffffff"
                  className="w-full text-xs font-mono uppercase bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                />
              </div>
            </div>
          </div>

          {/* Aesthetic Presets Swatches */}
          <div className="space-y-1.5 pt-1.5" id="color-palette-presets">
            <span className="text-[10px] font-bold text-slate-500 flex items-center gap-1 uppercase tracking-wider">
              <IconPalette size={11} className="text-slate-400" /> Preset
              Duotones
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {PALETTE_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    onChange({
                      foregroundColor: preset.fg,
                      backgroundColor: preset.bg,
                      paletteMode: 'duotone',
                    });
                    onCommit?.({
                      foregroundColor: preset.fg,
                      backgroundColor: preset.bg,
                      paletteMode: 'duotone',
                    });
                  }}
                  className="flex items-center gap-1.5 p-1 rounded-md border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition text-left text-[10px] font-medium text-slate-400 cursor-pointer"
                >
                  <div className="flex w-5 h-5 rounded-full overflow-hidden border border-slate-800 shrink-0">
                    <span
                      className="w-1/2"
                      style={{ backgroundColor: preset.fg }}
                    />
                    <span
                      className="w-1/2"
                      style={{ backgroundColor: preset.bg }}
                    />
                  </div>
                  <span className="truncate leading-none">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Advanced Global Canvas Compositing Blend Mode */}
      <div className="flex flex-col space-y-1 pt-2.5 border-t border-slate-800/40">
        <label
          htmlFor="blend-mode"
          className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"
        >
          Canvas Layer Blend Mode
        </label>
        <select
          id="blend-mode"
          value={params.blendMode}
          onChange={(e) => {
            onChange({ blendMode: e.target.value as any });
            onCommit?.({ blendMode: e.target.value as any });
          }}
          className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer"
        >
          <option value="normal" className="bg-slate-900">
            Normal (Draws Over)
          </option>
          <option value="multiply" className="bg-slate-900">
            Multiply (Subtractive Inks)
          </option>
          <option value="screen" className="bg-slate-900">
            Screen (Additive Projector)
          </option>
          <option value="overlay" className="bg-slate-900">
            Overlay (High Contrast Pop)
          </option>
        </select>
      </div>

      {/* Background Transparency Toggle */}
      <div className="flex items-center justify-between py-1 border-t border-slate-800/40 pt-2.5">
        <div className="flex flex-col">
          <label
            htmlFor="bg-transparent"
            className="text-xs font-semibold text-slate-300 cursor-pointer"
          >
            Transparent Background
          </label>
          <span className="text-[10px] text-slate-505 mt-0.5">
            Render dots without background fill
          </span>
        </div>
        <button
          id="bg-transparent"
          type="button"
          onClick={() => {
            onChange({ transparent: !params.transparent });
            onCommit?.({ transparent: !params.transparent });
          }}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            params.transparent ? 'bg-indigo-600' : 'bg-slate-800'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              params.transparent ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Global Opacity Alpha Slider */}
      <div className="pt-2 border-t border-slate-800/40">
        <SliderInput
          id="alpha-val"
          label="Ink Opacity (Alpha)"
          value={params.alpha ?? 1.0}
          min={0.0}
          max={1.0}
          step={0.05}
          unit=""
          onChange={(val) => onChange({ alpha: val })}
          onCommit={(val) => onCommit?.({ alpha: val })}
        />
      </div>

      {/* Shade Slider */}
      <div className="pt-2 border-t border-slate-800/40">
        <SliderInput
          id="shade-val"
          label="Shade (Darken)"
          value={params.shade ?? 0}
          min={0.0}
          max={1.0}
          step={0.05}
          unit=""
          onChange={(val) => onChange({ shade: val })}
          onCommit={(val) => onCommit?.({ shade: val })}
        />
      </div>

      {/* Quick RGB Decompose */}
      <div className="pt-2.5 border-t border-slate-800/40 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <label
              htmlFor="decompose-active"
              className="text-xs font-bold text-slate-300 cursor-pointer"
            >
              Channel Decomposition Overlay
            </label>
            <span className="text-[10px] text-slate-505 mt-0.5">
              Overlays 3 custom channel passes
            </span>
          </div>
          <button
            id="decompose-active"
            type="button"
            onClick={() => {
              onChange({ decompose: !params.decompose });
              onCommit?.({ decompose: !params.decompose });
            }}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              params.decompose ? 'bg-indigo-600' : 'bg-slate-800'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                params.decompose ? 'translate-x-4' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {!params.decompose && (
          <button
            type="button"
            onClick={() => {
              onChange({
                decompose: true,
                channel1: 'Red',
                color1: '#ff0000',
                channel2: 'Green',
                color2: '#00ff00',
                channel3: 'Blue',
                color3: '#0000ff',
              });
              onCommit?.({
                decompose: true,
                channel1: 'Red',
                color1: '#ff0000',
                channel2: 'Green',
                color2: '#00ff00',
                channel3: 'Blue',
                color3: '#0000ff',
              });
            }}
            className="w-full py-1.5 rounded-lg text-[10px] font-bold bg-red-950/30 border border-red-900/40 text-red-400 hover:bg-red-950/50 transition cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="w-2 h-2 rounded-full bg-green-500" />
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            Quick RGB Decompose
          </button>
        )}

        {params.decompose && (
          <div
            className="space-y-3.5 p-3 bg-slate-950/20 border border-slate-800 rounded-lg animate-fade-in text-xs"
            id="decompose-channels-container"
          >
            {/* Pass 1 */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">
                  Pass 1 Channel
                </label>
                <select
                  value={params.channel1}
                  onChange={(e) => {
                    onChange({ channel1: e.target.value });
                    onCommit?.({ channel1: e.target.value });
                  }}
                  className="text-xs bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300 w-full cursor-pointer"
                >
                  <option value="None">None</option>
                  <option value="Red">Red</option>
                  <option value="Green">Green</option>
                  <option value="Blue">Blue</option>
                  <option value="Cyan">Cyan</option>
                  <option value="Magenta">Magenta</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Black">Black</option>
                  <option value="Luminance">Luminance</option>
                  <option value="Alpha">Alpha</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">
                  Color 1
                </label>
                <div className="flex items-center space-x-1.5">
                  <input
                    type="color"
                    value={params.color1}
                    onChange={(e) => onChange({ color1: e.target.value })}
                    onBlur={(e) => onCommit?.({ color1: e.target.value })}
                    className="w-7 h-7 rounded border border-slate-800 cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={params.color1}
                    onChange={(e) => onChange({ color1: e.target.value })}
                    onBlur={(e) => onCommit?.({ color1: e.target.value })}
                    className="w-full text-[10px] font-mono uppercase bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200"
                  />
                </div>
              </div>
            </div>

            {/* Pass 2 */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">
                  Pass 2 Channel
                </label>
                <select
                  value={params.channel2}
                  onChange={(e) => {
                    onChange({ channel2: e.target.value });
                    onCommit?.({ channel2: e.target.value });
                  }}
                  className="text-xs bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300 w-full cursor-pointer"
                >
                  <option value="None">None</option>
                  <option value="Red">Red</option>
                  <option value="Green">Green</option>
                  <option value="Blue">Blue</option>
                  <option value="Cyan">Cyan</option>
                  <option value="Magenta">Magenta</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Black">Black</option>
                  <option value="Luminance">Luminance</option>
                  <option value="Alpha">Alpha</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">
                  Color 2
                </label>
                <div className="flex items-center space-x-1.5">
                  <input
                    type="color"
                    value={params.color2}
                    onChange={(e) => onChange({ color2: e.target.value })}
                    onBlur={(e) => onCommit?.({ color2: e.target.value })}
                    className="w-7 h-7 rounded border border-slate-800 cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={params.color2}
                    onChange={(e) => onChange({ color2: e.target.value })}
                    onBlur={(e) => onCommit?.({ color2: e.target.value })}
                    className="w-full text-[10px] font-mono uppercase bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200"
                  />
                </div>
              </div>
            </div>

            {/* Pass 3 */}
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">
                  Pass 3 Channel
                </label>
                <select
                  value={params.channel3}
                  onChange={(e) => {
                    onChange({ channel3: e.target.value });
                    onCommit?.({ channel3: e.target.value });
                  }}
                  className="text-xs bg-slate-900 border border-slate-800 rounded px-2 py-1 text-slate-300 w-full cursor-pointer"
                >
                  <option value="None">None</option>
                  <option value="Red">Red</option>
                  <option value="Green">Green</option>
                  <option value="Blue">Blue</option>
                  <option value="Cyan">Cyan</option>
                  <option value="Magenta">Magenta</option>
                  <option value="Yellow">Yellow</option>
                  <option value="Black">Black</option>
                  <option value="Luminance">Luminance</option>
                  <option value="Alpha">Alpha</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] text-slate-400 font-bold uppercase">
                  Color 3
                </label>
                <div className="flex items-center space-x-1.5">
                  <input
                    type="color"
                    value={params.color3}
                    onChange={(e) => onChange({ color3: e.target.value })}
                    onBlur={(e) => onCommit?.({ color3: e.target.value })}
                    className="w-7 h-7 rounded border border-slate-800 cursor-pointer bg-transparent p-0"
                  />
                  <input
                    type="text"
                    value={params.color3}
                    onChange={(e) => onChange({ color3: e.target.value })}
                    onBlur={(e) => onCommit?.({ color3: e.target.value })}
                    className="w-full text-[10px] font-mono uppercase bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-slate-200"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
