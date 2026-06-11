/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_PARAMS,
  DEFAULT_GIF_PARAMS,
  HalftoneParams,
  GifEngineParams,
  PRESETS_DATA,
  mapConfigPresetToParams,
} from './types';
import { useHistoryState } from './hooks/useHistoryState';
import { useHalftoneProcessor } from './hooks/useHalftoneProcessor';
import { TopNavbar } from './components/Layout/TopNavbar';
import { MainWorkspace } from './components/Layout/MainWorkspace';
import { ControlSidebar } from './components/Layout/ControlSidebar';
import { exportToSVG } from './utils/svgExporter';

// @ts-ignore
import gifshot from 'gifshot';

export default function App() {
  // Use history state to organize Undo/Redo parameters
  const {
    state: params,
    setState: setParams,
    setStateDirect: setParamsDirect,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
  } = useHistoryState(DEFAULT_PARAMS);

  // Gif parameters
  const [gifParams, setGifParams] =
    useState<GifEngineParams>(DEFAULT_GIF_PARAMS);

  // Custom presets database loaded from localStorage
  const [presets, setPresets] = useState<Record<string, any>>(() => {
    try {
      const saved = localStorage.getItem('halftone_ashura_custom_presets');
      const custom = saved ? JSON.parse(saved) : {};
      return { ...PRESETS_DATA, ...custom };
    } catch (e) {
      console.error('Failed to parse custom presets:', e);
      return { ...PRESETS_DATA };
    }
  });

  const handleSavePreset = (name: string, presetParams: HalftoneParams) => {
    const presetCopy = { ...presetParams, selectedPresetId: name };
    const newPresets = { ...presets, [name]: presetCopy };
    setPresets(newPresets);
    localStorage.setItem(
      'halftone_ashura_custom_presets',
      JSON.stringify(
        Object.fromEntries(
          Object.entries(newPresets).filter(([k]) => !PRESETS_DATA[k]),
        ),
      ),
    );
    // Set parameters directly to save new preset ID
    setParams({ ...presetParams, selectedPresetId: name });
  };

  const handleDeletePreset = (name: string) => {
    if (PRESETS_DATA[name]) return; // Cannot delete default presets
    const { [name]: removed, ...remaining } = presets;
    setPresets(remaining);
    localStorage.setItem(
      'halftone_ashura_custom_presets',
      JSON.stringify(
        Object.fromEntries(
          Object.entries(remaining).filter(([k]) => !PRESETS_DATA[k]),
        ),
      ),
    );
    if (params.selectedPresetId === name) {
      const defaultPresetParams = mapConfigPresetToParams(
        'Default',
        params.uiMode,
      );
      setParams(defaultPresetParams);
    }
  };

  // Compiler animation states
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileProgress, setCompileProgress] = useState(0);
  const [compileStatus, setCompileStatus] = useState('');
  const [frameCountText, setFrameCountText] = useState('');

  // Primary rendering hooks
  const {
    sourceImage,
    setSourceImage,
    loadedImageName,
    setLoadedImageName,
    preprocessImage,
    applyBackgroundRemover,
    renderHalftone,
  } = useHalftoneProcessor();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Track last preprocessing parameters to avoid heavy box blurs/sharpening on simple spacing/color edits
  const lastPreprocessKeysRef = useRef<string>('');

  // Sync canvas with params changes (except while compiling is active)
  useEffect(() => {
    if (isCompiling) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const preprocessKeys = JSON.stringify({
      hasSource: sourceImage ? true : false,
      loadedImageName,
      resolution: params.resolution,
      fitMode: params.fitMode,
      blur: params.blur,
      sharpenAmount: params.sharpenAmount,
      contrast: params.contrast,
      gamma: params.gamma,
      clampLow: params.clampLow,
      clampHigh: params.clampHigh,
    });

    if (preprocessKeys !== lastPreprocessKeysRef.current) {
      lastPreprocessKeysRef.current = preprocessKeys;
      preprocessImage(canvas, params);
    }

    renderHalftone(canvas, params);
  }, [
    params,
    preprocessImage,
    renderHalftone,
    isCompiling,
    sourceImage,
    loadedImageName,
  ]);

  // Handle uploaded images
  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setLoadedImageName(file.name);
        setSourceImage(img);
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Switch between pre-loaded test assets
  const handleAssetSelect = (type: 'character' | 'mandala' | 'pattern') => {
    let title = 'Default Template: Geometric Character';
    if (type === 'mandala') title = 'Default Template: Geometric Mandala';
    if (type === 'pattern') title = 'Default Template: Swirly Gradient Wave';

    setLoadedImageName(title);

    // Clear currently loaded image to invoke procedural generator
    setSourceImage(null);

    // Forces a process tick in next cycle
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        preprocessImage(canvas, params, type);
        renderHalftone(canvas, params);
      }
    }, 50);
  };

  // Apply alpha key mask remover
  const handleApplyBackgroundRemover = (threshold: number) => {
    applyBackgroundRemover(threshold);
    const canvas = canvasRef.current;
    if (canvas) {
      renderHalftone(canvas, params);
    }
  };

  // Apply viewport square crop coordinates
  const handleCropApply = (
    xOffset: number,
    yOffset: number,
    cropSize: number,
  ) => {
    // Shifting elements to center-zoom on coordinates bounds
    const shiftedSpacing = Math.round(params.spacing * cropSize);
    setParams({
      ...params,
      spacing: shiftedSpacing > 4 ? shiftedSpacing : 4,
    });
  };

  // Change sliders & push states (supports debouncing or direct dragging offsets)
  const handleParamsChange = (updated: Partial<HalftoneParams>) => {
    setParamsDirect({ ...params, ...updated });
  };

  // Triggered when sliders dragging finishes (to save undo history)
  const handleParamsCommit = (updated: Partial<HalftoneParams>) => {
    setParams({ ...params, ...updated });
  };

  // Downloading processed high-res PNG
  const handleDownloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `${loadedImageName.replace(/\.[^/.]+$/, '')}-ashura.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Downloading Scalable Vector Graphics XML elements paths
  const handleDownloadSVG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Extract processed data directly from memory state
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const res = params.resolution;
    const imgData = ctx.getImageData(0, 0, res, res);

    const svgXml = exportToSVG(params, res, res, imgData.data);

    const blob = new Blob([svgXml], { type: 'image/svg+xml;charset=utf-8' });
    const link = document.createElement('a');
    link.download = `${loadedImageName.replace(/\.[^/.]+$/, '')}-ashura.svg`;
    link.href = URL.createObjectURL(blob);
    link.click();
  };

  // Specialized Timeline loop anim building
  const handleCompileGIF = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsCompiling(true);
    setCompileProgress(0);
    setCompileStatus('Initializing GIF Sequencer...');

    const targetParam = gifParams.targetParam;
    const startVal = gifParams.startValue;
    const endVal = gifParams.endValue;
    const frameCount = gifParams.frameCount;

    const frames: string[] = [];

    try {
      // Loop elements and off-screen render each frame
      for (let i = 0; i < frameCount; i++) {
        const frameProgress = Math.round(((i + 1) / frameCount) * 55);
        setCompileProgress(frameProgress);
        setCompileStatus(`Rendering frame ${i + 1}/${frameCount}...`);
        setFrameCountText(`Frame ${i + 1}/${frameCount}`);

        // Linear interpolation calculations
        const t = frameCount > 1 ? i / (frameCount - 1) : 0;
        const currentVal = startVal + t * (endVal - startVal);

        // Render transient parameters cleanly
        const transientParams = {
          ...params,
          [targetParam]: currentVal,
        };

        const tempCanvas = document.createElement('canvas');
        preprocessImage(tempCanvas, transientParams);
        renderHalftone(tempCanvas, transientParams);

        // Push base64 frame image URI
        frames.push(tempCanvas.toDataURL('image/png'));

        // Brief delay yielding execution so DOM updating displays progress
        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      setCompileStatus('Assembling sequential frames...');
      setCompileProgress(65);

      // Trigger gifshot builder pipeline
      gifshot.createGIF(
        {
          images: frames,
          gifWidth: params.resolution > 600 ? 600 : params.resolution,
          gifHeight: params.resolution > 600 ? 600 : params.resolution,
          interval: 1 / gifParams.fps,
          numWorkers: 4,
        },
        (obj: any) => {
          if (!obj.error) {
            setCompileProgress(100);
            setCompileStatus('Success! Downloading GIF file...');

            // Serve assembled blob output
            const link = document.createElement('a');
            link.download = `${loadedImageName.replace(/\.[^/.]+$/, '')}-animation-ashura.gif`;
            link.href = obj.image;
            link.click();

            // Settle indicators
            setTimeout(() => {
              setIsCompiling(false);
              setFrameCountText('');
            }, 2000);
          } else {
            console.error('GIF compiling failed:', obj.error);
            setCompileStatus(`Failed: ${obj.error}`);
            setIsCompiling(false);
            setFrameCountText('');
          }
        },
      );
    } catch (err: any) {
      console.error('Error during batch rendering loop:', err);
      setCompileStatus(`Compilation error.`);
      setIsCompiling(false);
      setFrameCountText('');
    }
  };

  return (
    <div
      className="flex flex-col h-screen w-screen bg-[#12151C] font-sans"
      id="ashura-applet-root"
    >
      {/* 1. Header Toolbar Nav navigation */}
      <TopNavbar
        params={params}
        onChange={handleParamsChange}
        onFileSelect={handleFileSelect}
        onAssetSelect={handleAssetSelect}
        onApplyBackgroundRemover={handleApplyBackgroundRemover}
        onCropApply={handleCropApply}
        onDownloadPNG={handleDownloadPNG}
        onDownloadSVG={handleDownloadSVG}
        onDownloadGIF={handleCompileGIF}
        undo={undo}
        redo={redo}
        reset={reset}
        canUndo={canUndo}
        canRedo={canRedo}
        loadedImageName={loadedImageName}
      />

      {/* 2. Main Workspace core area */}
      <div
        className="flex-1 flex overflow-hidden w-full relative z-10"
        id="main-splits-container"
      >
        {/* Render Viewport */}
        <MainWorkspace
          params={params}
          canvasRef={canvasRef}
          onFileSelect={handleFileSelect}
          frameCountText={frameCountText}
          loadedImageName={loadedImageName}
        />

        {/* Adjustments control Sidebar */}
        <ControlSidebar
          params={params}
          onChange={handleParamsChange}
          onCommit={handleParamsCommit}
          gifParams={gifParams}
          onGifParamsChange={(updated) =>
            setGifParams({ ...gifParams, ...updated })
          }
          onCompileGif={handleCompileGIF}
          isCompiling={isCompiling}
          compileProgress={compileProgress}
          compileStatusMessage={compileStatus}
          presets={presets}
          onSavePreset={handleSavePreset}
          onDeletePreset={handleDeletePreset}
        />
      </div>
    </div>
  );
}
