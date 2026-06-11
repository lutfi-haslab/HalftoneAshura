/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { HalftoneParams } from '../../types';
import { IconCopy, IconCheck } from '@tabler/icons-react';

interface MainWorkspaceProps {
  params: HalftoneParams;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  onFileSelect: (file: File) => void;
  frameCountText?: string; // used during batch compile
  loadedImageName: string;
}

export const MainWorkspace: React.FC<MainWorkspaceProps> = ({
  params,
  canvasRef,
  onFileSelect,
  frameCountText = '',
  loadedImageName,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const [dotsCount, setDotsCount] = useState<number>(0);

  // Dynamic dots/elements calculation based on spacing & type
  useEffect(() => {
    if (params.stipplingActive) {
      setDotsCount(params.stipplingPoints);
    } else {
      // Estimate grid nodes based on spacing & resolution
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
      className={`flex-1 bg-[#12151C] relative flex flex-col items-center justify-center p-6 select-none transition-colors overflow-hidden ${
        isDragging
          ? 'bg-[#181d27] border-2 border-dashed border-indigo-500/50'
          : ''
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      id="main-workspace-section"
    >
      {/* Background Dot Matrix Backdrop */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1.5px, transparent 1.5px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Floating Canvas Top Toolbar Actions */}
      <div
        className="absolute top-4 right-6 z-20 flex items-center space-x-2"
        id="canvas-floating-top-toolbar"
      >
        <button
          type="button"
          onClick={handleCopyPNG}
          className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm flex items-center gap-1.5 transition cursor-pointer"
          title="Copy exact processed canvas render as a PNG direct to clipboard"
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

        {/* Settings gear */}
        <button className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 p-1.5 rounded-lg shadow-sm cursor-pointer">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.43l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.28z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>
      </div>

      {frameCountText && (
        <div className="absolute top-16 left-6 z-20 bg-orange-600 text-white px-3 py-1 rounded-full text-[10px] font-mono shadow-md animate-pulse">
          {frameCountText}
        </div>
      )}

      {/* VIEWPORT CONTAINER BOX */}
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

      {/* Blue circular shield button in bottom left */}
      <button
        type="button"
        className="absolute bottom-4 left-6 w-9 h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg transition duration-200 cursor-pointer z-20"
        title="Verified security & licensing"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path
            fillRule="evenodd"
            d="M12.53 21.3L12 21.5l-.53-.2c-3.7-1.4-6.47-5.1-6.47-9.3V6.2l7-2.7 7 2.7v5.8c0 4.2-2.77 7.9-6.47 9.3zm-1.83-5.55l4.25-4.25-1.06-1.06-3.19 3.19-1.59-1.59-1.06 1.06 2.65 2.65z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Bottom Center Links */}
      <div className="absolute bottom-4 left-20 text-[10px] text-slate-500 font-bold space-x-3 flex items-center z-10">
        <a href="#" className="hover:text-slate-300 transition hover:underline">
          Changelog
        </a>
        <a href="#" className="hover:text-slate-300 transition hover:underline">
          Pricing
        </a>
        <a href="#" className="hover:text-slate-300 transition hover:underline">
          Terms of Service
        </a>
        <a href="#" className="hover:text-slate-300 transition hover:underline">
          Privacy Policy
        </a>
      </div>

      {/* Bottom Right Metadata Indicator Panel */}
      <div className="absolute bottom-4 right-6 flex items-center space-x-3 text-[10px] font-extrabold text-slate-500 z-10">
        <span>{dotsCount.toLocaleString()} dots</span>
        <span>
          {params.resolution}×{params.resolution} px
        </span>
        <span className="flex items-center space-x-1">
          <span className="w-3.5 h-3.5 rounded-full border border-slate-800 bg-[#0B0E14]" />
          <span className="w-3.5 h-3.5 rounded-full border border-slate-800 bg-[#12151C]" />
          <span className="w-3.5 h-3.5 rounded-full border border-slate-900 bg-black" />
        </span>
      </div>
    </main>
  );
};
