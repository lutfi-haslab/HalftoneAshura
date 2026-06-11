/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  HalftoneParams,
  GifEngineParams,
  UIMode,
  PRESETS_DATA,
  mapConfigPresetToParams,
} from '../../types';
import { CanvasAdjustments } from '../Controls/CanvasAdjustments';
import { GridSettings } from '../Controls/GridSettings';
import { SamplingSettings } from '../Controls/SamplingSettings';
import { StipplingSettings } from '../Controls/StipplingSettings';
import { DotLineGeometry } from '../Controls/DotLineGeometry';
import { ColorPalette } from '../Controls/ColorPalette';
import { GifEngine } from '../Controls/GifEngine';
import {
  IconAdjustmentsHorizontal,
  IconLayoutGrid,
  IconFocus2,
  IconCircleDot,
  IconCone2,
  IconPalette,
  IconMovie,
  IconChevronDown,
  IconChevronUp,
} from '@tabler/icons-react';

interface ControlSidebarProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onCommit?: (updated: Partial<HalftoneParams>) => void;
  gifParams: GifEngineParams;
  onGifParamsChange: (updated: Partial<GifEngineParams>) => void;
  onCompileGif: () => void;
  isCompiling: boolean;
  compileProgress: number;
  compileStatusMessage: string;
  presets: Record<string, any>;
  onSavePreset: (name: string, presetParams: any) => void;
  onDeletePreset?: (name: string) => void;
}

export const ControlSidebar: React.FC<ControlSidebarProps> = ({
  params,
  onChange,
  onCommit,
  gifParams,
  onGifParamsChange,
  onCompileGif,
  isCompiling,
  compileProgress,
  compileStatusMessage,
  presets,
  onSavePreset,
  onDeletePreset,
}) => {
  const [newPresetName, setNewPresetName] = useState('');

  const handleSavePresetClick = () => {
    if (newPresetName.trim()) {
      onSavePreset(newPresetName.trim(), params);
      setNewPresetName('');
    }
  };
  // Accordion states
  const [activeSections, setActiveSections] = useState<Record<string, boolean>>(
    {
      canvas: true,
      grid: true,
      sampling: false,
      stippling: false,
      geometry: false,
      colors: false,
      gif: true,
    },
  );

  const toggleSection = (section: string) => {
    setActiveSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const isAdvanced = params.uiMode === 'advanced';

  return (
    <aside
      className="w-80 border-l border-slate-800 bg-[#0F1219] h-full flex flex-col overflow-y-auto select-none custom-scrollbar"
      id="control-sidebar-section"
    >
      {/* UI Mode Selector (Styled custom select picker) */}
      <div
        className="p-4 border-b border-slate-800 bg-slate-950/20"
        id="ui-mode-container"
      >
        <span className="text-[10px] font-bold text-slate-500 block uppercase tracking-wider mb-2">
          UI Mode
        </span>
        <div className="relative">
          <select
            id="ui-mode-selector"
            value={params.uiMode}
            onChange={(e) => {
              onChange({ uiMode: e.target.value as UIMode });
              onCommit?.({ uiMode: e.target.value as UIMode });
            }}
            className="text-xs bg-slate-900 border border-slate-880 rounded-lg pl-8 pr-8 py-2 text-slate-200 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer appearance-none shadow-sm"
          >
            <option value="simple">Simple</option>
            <option value="advanced">Advanced (All Settings)</option>
          </select>
          {/* star icon on left */}
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-amber-500 pointer-events-none text-[11px]">
            ★
          </span>
          {/* chevron on right */}
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-[8px]">
            ▼
          </span>
        </div>
      </div>

      {/* PRESETS DROPDOWN SELECT PICKER */}
      <div
        className="p-4 border-b border-slate-800 bg-slate-950/20 space-y-3"
        id="presets-panel-container"
      >
        <span className="text-[10px] font-bold text-slate-500 block uppercase tracking-wider font-sans">
          Configuration Preset
        </span>
        <div className="relative">
          <select
            id="presets-selector"
            value={params.selectedPresetId || 'Default'}
            onChange={(e) => {
              const name = e.target.value;
              if (presets[name] && !PRESETS_DATA[name]) {
                onChange({
                  ...presets[name],
                  selectedPresetId: name,
                  uiMode: params.uiMode,
                });
                onCommit?.({
                  ...presets[name],
                  selectedPresetId: name,
                  uiMode: params.uiMode,
                });
              } else {
                const mapped = mapConfigPresetToParams(name, params.uiMode);
                onChange(mapped);
                onCommit?.(mapped);
              }
            }}
            className="text-xs bg-slate-900 border border-slate-800 rounded-lg pl-3 pr-8 py-2 text-slate-200 font-bold focus:outline-none focus:ring-1 focus:ring-indigo-500/50 w-full cursor-pointer appearance-none shadow-sm"
          >
            {Object.keys(presets).map((name) => (
              <option
                key={name}
                value={name}
                className="bg-slate-900 text-slate-200"
              >
                {name}
              </option>
            ))}
          </select>
          {/* chevron on right */}
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-[8px]">
            ▼
          </span>
        </div>

        {/* Save/Manage Custom Presets Form */}
        <div className="pt-2 border-t border-slate-800/40 space-y-2">
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              id="new-preset-name-input"
              placeholder="Custom Preset Name"
              value={newPresetName}
              onChange={(e) => setNewPresetName(e.target.value)}
              className="text-xs bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-slate-200 font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500/50 flex-1"
            />
            <button
              type="button"
              onClick={handleSavePresetClick}
              disabled={!newPresetName.trim()}
              className={`text-[10px] font-bold px-2.5 py-1 rounded transition cursor-pointer ${
                newPresetName.trim()
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              Save
            </button>
          </div>

          {params.selectedPresetId &&
            !PRESETS_DATA[params.selectedPresetId] && (
              <button
                type="button"
                onClick={() => {
                  if (onDeletePreset) {
                    onDeletePreset(params.selectedPresetId);
                  }
                }}
                className="text-[9px] font-extrabold text-rose-500 hover:text-rose-400 transition cursor-pointer uppercase tracking-wider block"
              >
                Delete Custom Preset
              </button>
            )}
        </div>
      </div>

      {/* Accordions */}
      <div
        className="flex-1 divide-y divide-slate-800"
        id="accordion-container"
      >
        {/* SECTION A: Canvas Adjustments */}
        <div className="flex flex-col" id="accordion-section-canvas">
          <button
            type="button"
            onClick={() => toggleSection('canvas')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-800/40 transition text-left cursor-pointer bg-transparent"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <IconAdjustmentsHorizontal size={15} className="text-slate-400" />
              <span>Canvas & Adjustments</span>
            </span>
            {activeSections.canvas ? (
              <IconChevronUp size={14} className="text-slate-500" />
            ) : (
              <IconChevronDown size={14} className="text-slate-500" />
            )}
          </button>

          {activeSections.canvas && (
            <div className="px-4 pb-4.5 pt-1 border-t border-slate-800/40 bg-[#0F1219]">
              <CanvasAdjustments
                params={params}
                onChange={onChange}
                onCommit={onCommit}
              />
            </div>
          )}
        </div>

        {/* SECTION B: Grid Settings */}
        <div className="flex flex-col" id="accordion-section-grid">
          <button
            type="button"
            onClick={() => toggleSection('grid')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-800/40 transition text-left cursor-pointer bg-transparent"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <IconLayoutGrid size={15} className="text-slate-400" />
              <span>Grid</span>
            </span>
            {activeSections.grid ? (
              <IconChevronUp size={14} className="text-slate-500" />
            ) : (
              <IconChevronDown size={14} className="text-slate-500" />
            )}
          </button>

          {activeSections.grid && (
            <div className="px-4 pb-4.5 pt-1 border-t border-slate-800/40 bg-[#0F1219]">
              <GridSettings
                params={params}
                onChange={onChange}
                onCommit={onCommit}
              />
            </div>
          )}
        </div>

        {/* SECTION C: Sampling Settings */}
        <div className="flex flex-col" id="accordion-section-sampling">
          <button
            type="button"
            onClick={() => toggleSection('sampling')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-800/40 transition text-left cursor-pointer bg-transparent"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <IconFocus2 size={15} className="text-slate-400" />
              <span>Sampling</span>
            </span>
            {activeSections.sampling ? (
              <IconChevronUp size={14} className="text-slate-500" />
            ) : (
              <IconChevronDown size={14} className="text-slate-500" />
            )}
          </button>

          {activeSections.sampling && (
            <div className="px-4 pb-4.5 pt-1 border-t border-slate-800/40 bg-[#0F1219]">
              <SamplingSettings
                params={params}
                onChange={onChange}
                onCommit={onCommit}
              />
            </div>
          )}
        </div>

        {/* SECTION D: Stippling Settings */}
        <div className="flex flex-col" id="accordion-section-stippling">
          <button
            type="button"
            onClick={() => toggleSection('stippling')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-800/40 transition text-left cursor-pointer bg-transparent"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <IconCircleDot size={15} className="text-slate-400" />
              <span>Stippling</span>
            </span>
            {activeSections.stippling ? (
              <IconChevronUp size={14} className="text-slate-500" />
            ) : (
              <IconChevronDown size={14} className="text-slate-500" />
            )}
          </button>

          {activeSections.stippling && (
            <div className="px-4 pb-4.5 pt-1 border-t border-slate-800/40 bg-[#0F1219]">
              <StipplingSettings
                params={params}
                onChange={onChange}
                onCommit={onCommit}
              />
            </div>
          )}
        </div>

        {/* SECTION E: Dot/Line Geometry */}
        <div className="flex flex-col" id="accordion-section-geometry">
          <button
            type="button"
            onClick={() => toggleSection('geometry')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-800/40 transition text-left cursor-pointer bg-transparent"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <IconCone2 size={15} className="text-slate-400" />
              <span>Dots & Lines</span>
            </span>
            {activeSections.geometry ? (
              <IconChevronUp size={14} className="text-slate-500" />
            ) : (
              <IconChevronDown size={14} className="text-slate-500" />
            )}
          </button>

          {activeSections.geometry && (
            <div className="px-4 pb-4.5 pt-1 border-t border-slate-800/40 bg-[#0F1219]">
              <DotLineGeometry
                params={params}
                onChange={onChange}
                onCommit={onCommit}
              />
            </div>
          )}
        </div>

        {/* SECTION F: Colors Palette */}
        <div className="flex flex-col" id="accordion-section-colors">
          <button
            type="button"
            onClick={() => toggleSection('colors')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-slate-800/40 transition text-left cursor-pointer bg-transparent"
          >
            <span className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <IconPalette size={15} className="text-slate-400" />
              <span>Colors</span>
            </span>
            {activeSections.colors ? (
              <IconChevronUp size={14} className="text-slate-500" />
            ) : (
              <IconChevronDown size={14} className="text-slate-500" />
            )}
          </button>

          {activeSections.colors && (
            <div className="px-4 pb-4.5 pt-1 border-t border-slate-800/40 bg-[#0F1219]">
              <ColorPalette
                params={params}
                onChange={onChange}
                onCommit={onCommit}
              />
            </div>
          )}
        </div>

        {/* SECTION G: specialized "GIF Batch Animator Engine" */}
        <div
          className="flex flex-col border-b border-slate-800"
          id="accordion-section-gif"
        >
          <button
            type="button"
            onClick={() => toggleSection('gif')}
            className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-orange-950/30 transition text-left cursor-pointer bg-orange-950/10 border-t border-orange-950/40"
          >
            <span className="flex items-center gap-2 text-xs font-extrabold text-orange-400">
              <IconMovie size={15} className="text-orange-400" />
              <span>Ashura GIF Batch Engine</span>
            </span>
            {activeSections.gif ? (
              <IconChevronUp size={14} className="text-orange-400/60" />
            ) : (
              <IconChevronDown size={14} className="text-orange-400/60" />
            )}
          </button>

          {activeSections.gif && (
            <div className="px-4 pb-4.5 pt-1.5 border-t border-orange-950/20 bg-[#0F1219]">
              <GifEngine
                gifParams={gifParams}
                onGifParamsChange={onGifParamsChange}
                onCompileTrigger={onCompileGif}
                isCompiling={isCompiling}
                compileProgress={compileProgress}
                compileStatusMessage={compileStatusMessage}
              />
            </div>
          )}
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-500 font-mono font-medium">
            HA-V1.4.2-ASHURA
          </span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[9px] uppercase font-bold text-emerald-500 tracking-wide">
              Ready
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};
