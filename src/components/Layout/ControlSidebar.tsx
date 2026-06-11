import React, { useState } from 'react';
import {
  HalftoneParams,
  GifEngineParams,
  UIMode,
  PRESETS_DATA,
  mapConfigPresetToParams,
  BatchImage,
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
  onCompileBatchGif?: () => void;
  isCompiling: boolean;
  compileProgress: number;
  compileStatusMessage: string;
  presets: Record<string, any>;
  onSavePreset: (name: string, presetParams: any) => void;
  onDeletePreset?: (name: string) => void;
  batchImages: BatchImage[];
  gifPreviewUrl: string | null;
  onDownloadGifPreview: () => void;
  onClearGifPreview: () => void;
  isPreviewPlaying: boolean;
  onPlayPreview: () => void;
  onPausePreview: () => void;
  onStopPreview: () => void;
}

export const ControlSidebar: React.FC<ControlSidebarProps> = ({
  params,
  onChange,
  onCommit,
  gifParams,
  onGifParamsChange,
  onCompileGif,
  onCompileBatchGif,
  isCompiling,
  compileProgress,
  compileStatusMessage,
  presets,
  onSavePreset,
  onDeletePreset,
  batchImages = [],
  gifPreviewUrl,
  onDownloadGifPreview,
  onClearGifPreview,
  isPreviewPlaying,
  onPlayPreview,
  onPausePreview,
  onStopPreview,
}) => {
  const [newPresetName, setNewPresetName] = useState('');

  const handleSavePresetClick = () => {
    if (newPresetName.trim()) {
      onSavePreset(newPresetName.trim(), params);
      setNewPresetName('');
    }
  };

  const [activeSections, setActiveSections] = useState<Record<string, boolean>>(
    {
      canvas: true,
      grid: true,
      sampling: false,
      stippling: false,
      geometry: false,
      colors: false,
    },
  );

  const toggleSection = (section: string) => {
    setActiveSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <aside
      className="w-80 border-l border-slate-800 bg-[#0F1219] h-full flex flex-col overflow-hidden select-none"
      id="control-sidebar-section"
    >
      {/* UI Mode Selector */}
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
          <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-amber-500 pointer-events-none text-[11px]">
            ★
          </span>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-[8px]">
            ▼
          </span>
        </div>
      </div>

      {/* PRESETS */}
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
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-[8px]">
            ▼
          </span>
        </div>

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

      {/* Scrollable Accordions */}
      <div
        className="flex-1 divide-y divide-slate-800 overflow-y-auto custom-scrollbar"
        id="accordion-container"
      >
        {/* Canvas */}
        <div className="flex flex-col">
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

        {/* Grid */}
        <div className="flex flex-col">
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

        {/* Sampling */}
        <div className="flex flex-col">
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

        {/* Stippling */}
        <div className="flex flex-col">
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

        {/* Geometry */}
        <div className="flex flex-col">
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

        {/* Colors */}
        <div className="flex flex-col">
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
      </div>

      {/* Fixed Bottom: Ashura GIF Batch Engine */}
      <div
        className="border-t border-orange-950/40 bg-orange-950/10"
        id="fixed-gif-engine-section"
      >
        <div className="px-4 py-3.5 bg-orange-950/30">
          <span className="flex items-center gap-2 text-xs font-extrabold text-orange-400">
            <IconMovie size={15} className="text-orange-400" />
            <span>Ashura GIF Batch Engine</span>
            {batchImages.length > 0 && (
              <span className="text-[8px] bg-orange-800/40 text-orange-300 px-1.5 py-0.5 rounded ml-auto font-mono">
                {batchImages.length} imgs
              </span>
            )}
          </span>
        </div>
        <div className="px-4 pb-4 pt-2 max-h-[40vh] overflow-y-auto custom-scrollbar">
          <GifEngine
            gifParams={gifParams}
            onGifParamsChange={onGifParamsChange}
            onCompileTrigger={onCompileGif}
            onCompileBatchGif={onCompileBatchGif}
            isCompiling={isCompiling}
            compileProgress={compileProgress}
            compileStatusMessage={compileStatusMessage}
            batchImages={batchImages}
            gifPreviewUrl={gifPreviewUrl}
            onDownloadGifPreview={onDownloadGifPreview}
            onClearGifPreview={onClearGifPreview}
            isPreviewPlaying={isPreviewPlaying}
            onPlayPreview={onPlayPreview}
            onPausePreview={onPausePreview}
            onStopPreview={onStopPreview}
          />
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/40 shrink-0">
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
