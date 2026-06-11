/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { HalftoneParams } from '../../types';
import {
  IconX,
  IconUpload,
  IconCrop,
  IconArrowBackUp,
  IconArrowForwardUp,
  IconRotate,
  IconGridDots,
  IconHexagon,
  IconCompass,
  IconLine,
  IconCircleDot,
  IconDownload,
  IconChevronDown,
  IconChevronUp,
  IconFolder,
} from '@tabler/icons-react';

interface TopNavbarProps {
  params: HalftoneParams;
  onChange: (updated: Partial<HalftoneParams>) => void;
  onFileSelect: (file: File) => void;
  onAssetSelect: (type: 'character' | 'mandala' | 'pattern') => void;
  onApplyBackgroundRemover: (threshold: number) => void;
  onCropApply: (xOffset: number, yOffset: number, cropSize: number) => void;
  onDownloadPNG: () => void;
  onDownloadSVG: () => void;
  onDownloadGIF: () => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
  canUndo: boolean;
  canRedo: boolean;
  loadedImageName: string;
  batchImageCount: number;
  onOpenImageStrip: () => void;
  onLoadFolder: (files: FileList) => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({
  params,
  onChange,
  onFileSelect,
  onAssetSelect,
  onApplyBackgroundRemover,
  onCropApply,
  onDownloadPNG,
  onDownloadSVG,
  onDownloadGIF,
  undo,
  redo,
  reset,
  canUndo,
  canRedo,
  loadedImageName,
  batchImageCount,
  onOpenImageStrip,
  onLoadFolder,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);

  // Modals / Dropdowns UI state
  const [cropOpen, setCropOpen] = useState(false);
  const [cropSizePercent, setCropSizePercent] = useState(80); // 100% is no crop
  const [exportDropdownOpen, setExportDropdownOpen] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleCropSubmit = () => {
    const size = cropSizePercent / 100;
    const offset = (1 - size) / 2;
    onCropApply(offset, offset, size);
    setCropOpen(false);
  };

  return (
    <div
      className="flex flex-col select-none relative z-30 font-sans"
      id="halftone-maker-top-header"
    >
      {/* Sleek single-row navbar */}
      <header className="h-14 border-b border-slate-800 bg-[#0F1219] flex items-center px-6 justify-between w-full">
        {/* Left Side: Brand/Logo & Info */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <IconCircleDot
              size={20}
              className="text-indigo-400 animate-pulse"
            />
            <span className="text-sm font-extrabold text-white tracking-tight font-sans">
              Halftone Ashura
            </span>
          </div>
          {loadedImageName && (
            <span className="hidden md:inline-block text-[10px] text-slate-400 font-mono border border-slate-800/80 bg-slate-950/60 px-2.5 py-0.5 rounded">
              {loadedImageName}
            </span>
          )}
        </div>

        {/* Center: Actions List */}
        <div className="flex items-center space-x-3">
          {/* Load Image */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer text-xs font-semibold"
            id="load-image-navbar-button"
            title="Load Image"
          >
            <IconUpload size={15} />
            <span>Load Image</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          {/* Load Folder for Batch GIF */}
          <button
            type="button"
            onClick={() => folderInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer text-xs font-semibold"
            id="load-folder-navbar-button"
            title="Load Folder of Images for Batch GIF"
          >
            <IconFolder size={15} />
            <span>Load Folder</span>
            {batchImageCount > 0 && (
              <span className="bg-orange-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full ml-1">
                {batchImageCount}
              </span>
            )}
          </button>
          <input
            type="file"
            ref={folderInputRef}
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                onLoadFolder(e.target.files);
              }
            }}
            accept="image/*"
            multiple
            {...({ webkitdirectory: 'true', directory: 'true' } as any)}
            className="hidden"
          />

          {/* Show Image Strip */}
          {batchImageCount > 0 && (
            <button
              type="button"
              onClick={onOpenImageStrip}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-orange-400 hover:text-orange-300 hover:bg-orange-950/30 transition cursor-pointer text-xs font-semibold border border-orange-900/40"
              title="Show batch images panel"
            >
              <span>{batchImageCount} images</span>
            </button>
          )}

          {/* Crop */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setCropOpen(!cropOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                cropOpen
                  ? 'bg-indigo-950/40 border-indigo-800 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              id="crop-navbar-button"
              title="Crop Canvas"
            >
              <IconCrop size={15} />
              <span>Crop</span>
            </button>
          </div>

          <div className="h-5 w-[1px] bg-slate-800" />

          {/* Undo */}
          <button
            type="button"
            disabled={!canUndo}
            onClick={undo}
            className={`p-1.5 rounded-lg transition ${
              canUndo
                ? 'text-slate-400 hover:text-white hover:bg-slate-800/60 cursor-pointer'
                : 'text-slate-700 cursor-not-allowed'
            }`}
            id="undo-navbar-button"
            title="Undo"
          >
            <IconArrowBackUp size={16} />
          </button>

          {/* Redo */}
          <button
            type="button"
            disabled={!canRedo}
            onClick={redo}
            className={`p-1.5 rounded-lg transition ${
              canRedo
                ? 'text-slate-400 hover:text-white hover:bg-slate-800/60 cursor-pointer'
                : 'text-slate-700 cursor-not-allowed'
            }`}
            id="redo-navbar-button"
            title="Redo"
          >
            <IconArrowForwardUp size={16} />
          </button>

          {/* Reset */}
          <button
            type="button"
            onClick={reset}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition cursor-pointer"
            id="reset-navbar-button"
            title="Reset Settings"
          >
            <IconRotate size={16} />
          </button>

          <div className="h-5 w-[1px] bg-slate-800" />

          {/* Grid Quick Shortcuts */}
          <div className="flex items-center space-x-1" id="quick-grids-navbar">
            <button
              type="button"
              onClick={() =>
                onChange({ gridType: 'square', stipplingActive: false })
              }
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                params.gridType === 'square' && !params.stipplingActive
                  ? 'bg-indigo-950/40 border-indigo-800 text-indigo-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              id="quick-grid-square"
              title="Square Grid"
            >
              <IconGridDots size={16} />
            </button>

            <button
              type="button"
              onClick={() =>
                onChange({ gridType: 'hexagonal', stipplingActive: false })
              }
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                params.gridType === 'hexagonal' && !params.stipplingActive
                  ? 'bg-indigo-950/40 border-indigo-800 text-indigo-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              id="quick-grid-hexagon"
              title="Hexagonal Grid"
            >
              <IconHexagon size={16} />
            </button>

            <button
              type="button"
              onClick={() =>
                onChange({ gridType: 'radial', stipplingActive: false })
              }
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                params.gridType === 'radial' && !params.stipplingActive
                  ? 'bg-indigo-950/40 border-indigo-800 text-indigo-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              id="quick-grid-radial"
              title="Radial Grid"
            >
              <IconCompass size={16} />
            </button>

            <button
              type="button"
              onClick={() =>
                onChange({ gridType: 'line', stipplingActive: false })
              }
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                params.gridType === 'line' && !params.stipplingActive
                  ? 'bg-indigo-950/40 border-indigo-800 text-indigo-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              id="quick-grid-line"
              title="Line Grid"
            >
              <IconLine size={16} />
            </button>

            <button
              type="button"
              onClick={() =>
                onChange({ gridType: 'ring', stipplingActive: false })
              }
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                params.gridType === 'ring' && !params.stipplingActive
                  ? 'bg-indigo-950/40 border-indigo-800 text-indigo-400 font-bold'
                  : 'border-transparent text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              id="quick-grid-ring"
              title="Ring Grid"
            >
              <IconCircleDot size={16} />
            </button>
          </div>
        </div>

        {/* Right Side: Export Dropdown Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setExportDropdownOpen(!exportDropdownOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-lg shadow-indigo-500/10 transition cursor-pointer"
            id="download-png-navbar-button"
          >
            <IconDownload size={14} />
            <span>Export</span>
            {exportDropdownOpen ? (
              <IconChevronUp size={12} />
            ) : (
              <IconChevronDown size={12} />
            )}
          </button>

          {exportDropdownOpen && (
            <div className="absolute right-0 top-10 w-44 bg-[#0F1219] border border-slate-800 rounded-lg shadow-2xl py-1 z-40 text-xs font-semibold text-slate-300 animate-fade-in">
              <button
                type="button"
                onClick={() => {
                  onDownloadPNG();
                  setExportDropdownOpen(false);
                }}
                className="w-full px-3 py-2 text-left hover:bg-slate-800/60 text-slate-300 hover:text-white transition flex items-center gap-2"
              >
                <span>Download PNG</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onDownloadSVG();
                  setExportDropdownOpen(false);
                }}
                className="w-full px-3 py-2 text-left hover:bg-slate-800/60 text-slate-300 hover:text-white transition flex items-center gap-2"
              >
                <span>Download SVG</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Crop Frame Overlay Panel (Styled Premium Dark Theme) */}
      {cropOpen && (
        <div
          className="absolute top-16 left-60 bg-[#0F1219] border border-slate-800 shadow-2xl rounded-xl p-4 w-72 z-50 animate-fade-in-up"
          id="crop-overlay"
        >
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-xs font-bold text-slate-200">
              Crop Frame Viewport
            </span>
            <button
              type="button"
              onClick={() => setCropOpen(false)}
              className="text-slate-450 hover:text-white transition-colors cursor-pointer"
            >
              <IconX size={15} />
            </button>
          </div>
          <p className="text-[10px] text-slate-500 mb-3 leading-relaxed">
            Scales down and crops the central boundaries of the image relative
            to base grid coordinates resolution.
          </p>
          <input
            type="range"
            min={40}
            max={100}
            step={5}
            value={cropSizePercent}
            onChange={(e) => setCropSizePercent(parseInt(e.target.value))}
            className="w-full accent-indigo-500 mb-3 bg-slate-850 h-1 rounded appearance-none"
          />
          <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-3.5">
            <span>Tight Crop (40%)</span>
            <span className="bg-slate-950 border border-slate-800 text-indigo-400 px-1.5 py-0.5 rounded text-[10px] font-mono">
              {cropSizePercent}%
            </span>
            <span>Uncropped (100%)</span>
          </div>
          <button
            type="button"
            onClick={handleCropSubmit}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold shadow-lg shadow-indigo-500/10 transition duration-150 cursor-pointer"
          >
            Apply Square Crop
          </button>
        </div>
      )}
    </div>
  );
};
