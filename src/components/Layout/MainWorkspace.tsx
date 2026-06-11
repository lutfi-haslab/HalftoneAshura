import React, { useRef, useState, useEffect } from 'react';
import { HalftoneParams, BatchImage } from '../../types';
import { IconCopy, IconCheck, IconDownload, IconX } from '@tabler/icons-react';

interface MainWorkspaceProps {
  params: HalftoneParams;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  onFileSelect: (file: File) => void;
  frameCountText?: string;
  loadedImageName: string;
  batchImages: BatchImage[];
  isPreviewPlaying: boolean;
  previewFrameIndex: number;
  gifPreviewUrl: string | null;
  onClearGifPreview: () => void;
  onDownloadGifPreview: () => void;
}

export const MainWorkspace: React.FC<MainWorkspaceProps> = ({
  params,
  canvasRef,
  onFileSelect,
  frameCountText = '',
  loadedImageName,
  batchImages = [],
  isPreviewPlaying,
  previewFrameIndex,
  gifPreviewUrl,
  onClearGifPreview,
  onDownloadGifPreview,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dotsCount, setDotsCount] = useState<number>(0);

  const hasBatch = batchImages.length > 1;
  const showSideBySide = hasBatch;
  const currentOriginalSrc =
    batchImages.length > 0
      ? batchImages[previewFrameIndex % batchImages.length]?.src
      : null;

  useEffect(() => {
    if (params.stipplingActive) {
      setDotsCount(params.stipplingPoints);
    } else {
      const S = params.spacing;
      const res = params.resolution;
      if (params.gridType === 'radial') {
        let count = 0;
        const maxRadius = res * 0.8;
        for (let rRad = S; rRad < maxRadius; rRad += S) {
          count += Math.floor((2 * Math.PI * rRad) / S);
        }
        setDotsCount(count);
      } else if (params.gridType === 'ring') {
        const circum = 2 * Math.PI * (res * 0.4);
        setDotsCount(Math.round(circum / (S * 0.12)));
      } else {
        const rows =
          res / (params.gridType === 'hexagonal' ? S * (Math.sqrt(3) / 2) : S);
        const cols = res / S;
        setDotsCount(Math.round(rows * cols));
      }
    }
  }, [
    params.spacing,
    params.gridType,
    params.resolution,
    params.stipplingActive,
    params.stipplingPoints,
  ]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleCopyPNG = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      canvas.toBlob(async (blob) => {
        if (blob) {
          await navigator.clipboard.write([
            new ClipboardItem({
              'image/png': blob,
            }),
          ]);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      });
    } catch (err) {
      console.error('Failed to copy image to clipboard:', err);
    }
  };

  return (
    <main
      className={`flex-1 bg-[#12151C] relative flex flex-col items-center justify-center p-4 select-none transition-colors overflow-hidden ${
        isDragging
          ? 'bg-[#181d27] border-2 border-dashed border-indigo-500/50'
          : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      id="main-workspace-section"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1.5px, transparent 1.5px)',
          backgroundSize: '16px 16px',
        }}
      />

      <div
        className="absolute top-4 right-6 z-20 flex items-center space-x-2"
        id="canvas-floating-top-toolbar"
      >
        <button
          type="button"
          onClick={handleCopyPNG}
          className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm flex items-center gap-1.5 transition cursor-pointer"
          title="Copy PNG to clipboard"
          id="copy-png-floating-button"
        >
          {copied ? (
            <>
              <IconCheck size={14} className="text-emerald-500" />
              <span className="text-emerald-500">Copied!</span>
            </>
          ) : (
            <>
              <IconCopy size={14} className="text-slate-400" />
              <span>Copy PNG</span>
            </>
          )}
        </button>
      </div>

      {frameCountText && (
        <div className="absolute top-16 left-6 z-20 bg-orange-600 text-white px-3 py-1 rounded-full text-[10px] font-mono shadow-md animate-pulse">
          {frameCountText}
        </div>
      )}

      {/* GIF Preview overlay */}
      {gifPreviewUrl && (
        <div className="absolute inset-0 z-30 bg-black/80 flex items-center justify-center">
          <div className="bg-[#0F1219] border border-orange-800/40 rounded-xl shadow-2xl p-5 max-w-lg w-full mx-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                Compiled GIF Preview
              </span>
              <button
                type="button"
                onClick={onClearGifPreview}
                className="text-slate-500 hover:text-white transition cursor-pointer"
              >
                <IconX size={16} />
              </button>
            </div>
            <div className="bg-[#0B0E14] rounded-lg overflow-hidden border border-slate-800 aspect-square">
              <img
                src={gifPreviewUrl}
                alt="GIF Preview"
                className="w-full h-full object-contain"
              />
            </div>
            <button
              type="button"
              onClick={onDownloadGifPreview}
              className="w-full py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg transition cursor-pointer"
            >
              <IconDownload size={16} />
              Download GIF
            </button>
          </div>
        </div>
      )}

      {/* Side-by-side view: Original | Halftone */}
      {showSideBySide ? (
        <div className="flex items-center justify-center gap-5 h-full w-full max-h-[85vh] z-10">
          {/* Left: Original Image */}
          <div className="flex flex-col items-center gap-2 flex-1 max-w-[48%] h-full">
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
              Original
            </span>
            <div className="flex-1 w-full bg-[#0B0E14] rounded-lg shadow-2xl overflow-hidden border border-slate-800 relative flex items-center justify-center min-h-0">
              {currentOriginalSrc && (
                <img
                  src={currentOriginalSrc}
                  alt="Original"
                  className="max-w-full max-h-full object-contain"
                />
              )}
              {isPreviewPlaying && (
                <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[7px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  LIVE
                </div>
              )}
              <div className="absolute bottom-2 left-2 text-[8px] text-slate-400 font-mono bg-black/60 px-1.5 py-0.5 rounded">
                {(previewFrameIndex % batchImages.length) + 1}/
                {batchImages.length}
              </div>
            </div>
          </div>

          {/* Right: Halftone Processed */}
          <div className="flex flex-col items-center gap-2 flex-1 max-w-[48%] h-full">
            <span className="text-[9px] font-bold text-orange-500 uppercase tracking-widest">
              Halftone
            </span>
            <div className="flex-1 w-full bg-[#0B0E14] rounded-lg shadow-2xl overflow-hidden border border-slate-800 relative flex items-center justify-center min-h-0">
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-full object-contain cursor-crosshair"
                id="vector-rendering-viewport-canvas"
                style={{ width: '100%', height: '100%' }}
              />
              {isPreviewPlaying && (
                <div className="absolute top-2 right-2 bg-orange-600 text-white text-[7px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  PRESET
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Single canvas view (no batch) */
        <div
          className="h-[78vh] max-h-[78vh] aspect-square max-w-[85%] bg-[#0B0E14] rounded-lg shadow-2xl overflow-hidden border border-slate-800 relative flex items-center justify-center transition"
          id="canvas-viewport-container"
        >
          <canvas
            ref={canvasRef}
            className="max-w-full max-h-full object-contain cursor-crosshair transition-transform"
            id="vector-rendering-viewport-canvas"
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      )}

      {/* Bottom metadata */}
      <div className="absolute bottom-4 right-6 flex items-center space-x-3 text-[10px] font-extrabold text-slate-500 z-10">
        <span>{dotsCount.toLocaleString()} dots</span>
        <span>
          {params.resolution}x{params.resolution} px
        </span>
      </div>
    </main>
  );
};
