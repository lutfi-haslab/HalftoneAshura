import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  DEFAULT_PARAMS,
  DEFAULT_GIF_PARAMS,
  HalftoneParams,
  GifEngineParams,
  PRESETS_DATA,
  mapConfigPresetToParams,
  BatchImage,
} from './types';
import { useHistoryState } from './hooks/useHistoryState';
import { useHalftoneProcessor } from './hooks/useHalftoneProcessor';
import { TopNavbar } from './components/Layout/TopNavbar';
import { MainWorkspace } from './components/Layout/MainWorkspace';
import { ControlSidebar } from './components/Layout/ControlSidebar';
import { ImageStrip } from './components/Layout/ImageStrip';
import { exportToSVG } from './utils/svgExporter';

// @ts-ignore
import gifshot from 'gifshot';

export default function App() {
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

  const [gifParams, setGifParams] =
    useState<GifEngineParams>(DEFAULT_GIF_PARAMS);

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

  const [batchImages, setBatchImages] = useState<BatchImage[]>([]);
  const [selectedBatchIndex, setSelectedBatchIndex] = useState<number>(-1);
  const [showImageStrip, setShowImageStrip] = useState(false);

  const [gifPreviewUrl, setGifPreviewUrl] = useState<string | null>(null);

  // Animation playback
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [previewFrameIndex, setPreviewFrameIndex] = useState(0);
  const animTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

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
    setParams({ ...presetParams, selectedPresetId: name });
  };

  const handleDeletePreset = (name: string) => {
    if (PRESETS_DATA[name]) return;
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

  const [isCompiling, setIsCompiling] = useState(false);
  const [compileProgress, setCompileProgress] = useState(0);
  const [compileStatus, setCompileStatus] = useState('');
  const [frameCountText, setFrameCountText] = useState('');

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

  const lastPreprocessKeysRef = useRef<string>('');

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

  // Animation playback timer — cycles through batch images, each rendered through halftone via the normal pipeline
  useEffect(() => {
    if (isPreviewPlaying && batchImages.length > 1) {
      const delay = Math.max(1, Math.round(1000 / gifParams.fps));
      animTimerRef.current = setInterval(() => {
        setPreviewFrameIndex((prev) => {
          const next = (prev + 1) % batchImages.length;
          setSourceImage(batchImages[next].img);
          setLoadedImageName(batchImages[next].name);
          setSelectedBatchIndex(next);
          return next;
        });
      }, delay);
    }
    return () => {
      if (animTimerRef.current) {
        clearInterval(animTimerRef.current);
        animTimerRef.current = null;
      }
    };
  }, [
    isPreviewPlaying,
    gifParams.fps,
    batchImages,
    setSourceImage,
    setLoadedImageName,
  ]);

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

  const handleAssetSelect = (type: 'character' | 'mandala' | 'pattern') => {
    let title = 'Default Template: Geometric Character';
    if (type === 'mandala') title = 'Default Template: Geometric Mandala';
    if (type === 'pattern') title = 'Default Template: Swirly Gradient Wave';

    setLoadedImageName(title);
    setSourceImage(null);

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        preprocessImage(canvas, params, type);
        renderHalftone(canvas, params);
      }
    }, 50);
  };

  const handleApplyBackgroundRemover = (threshold: number) => {
    applyBackgroundRemover(threshold);
    const canvas = canvasRef.current;
    if (canvas) {
      renderHalftone(canvas, params);
    }
  };

  const handleCropApply = (
    xOffset: number,
    yOffset: number,
    cropSize: number,
  ) => {
    const shiftedSpacing = Math.round(params.spacing * cropSize);
    setParams({
      ...params,
      spacing: shiftedSpacing > 4 ? shiftedSpacing : 4,
    });
  };

  const handleParamsChange = (updated: Partial<HalftoneParams>) => {
    setParamsDirect({ ...params, ...updated });
  };

  const handleParamsCommit = (updated: Partial<HalftoneParams>) => {
    setParams({ ...params, ...updated });
  };

  const handleDownloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `${loadedImageName.replace(/\.[^/.]+$/, '')}-ashura.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleDownloadSVG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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

  const handleLoadFolder = useCallback(
    (files: FileList) => {
      const imageFiles = Array.from(files).filter((f) =>
        f.type.startsWith('image/'),
      );
      imageFiles.sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { numeric: true }),
      );

      const loaded: BatchImage[] = [];
      let loadedCount = 0;

      imageFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            loaded.push({
              name: file.name,
              src: e.target?.result as string,
              img,
            });
            loadedCount++;
            if (loadedCount === imageFiles.length) {
              loaded.sort((a, b) =>
                a.name.localeCompare(b.name, undefined, { numeric: true }),
              );
              setBatchImages(loaded);
              if (loaded.length > 0) {
                setSelectedBatchIndex(0);
                setPreviewFrameIndex(0);
                setLoadedImageName(loaded[0].name);
                setSourceImage(loaded[0].img);
                setShowImageStrip(true);
              }
            }
          };
          img.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
      });
    },
    [setSourceImage, setLoadedImageName],
  );

  const handleSelectBatchImage = useCallback(
    (index: number) => {
      if (index >= 0 && index < batchImages.length) {
        setSelectedBatchIndex(index);
        setPreviewFrameIndex(index);
        setLoadedImageName(batchImages[index].name);
        setSourceImage(batchImages[index].img);
      }
    },
    [batchImages, setSourceImage, setLoadedImageName],
  );

  const handleClearBatch = useCallback(() => {
    setBatchImages([]);
    setSelectedBatchIndex(-1);
    setPreviewFrameIndex(0);
    setIsPreviewPlaying(false);
    setShowImageStrip(false);
  }, []);

  const handlePlayPreview = useCallback(() => {
    if (batchImages.length > 1) {
      setIsPreviewPlaying(true);
    }
  }, [batchImages]);

  const handlePausePreview = useCallback(() => {
    setIsPreviewPlaying(false);
  }, []);

  const handleStopPreview = useCallback(() => {
    setIsPreviewPlaying(false);
    setPreviewFrameIndex(0);
    if (batchImages.length > 0) {
      setSelectedBatchIndex(0);
      setLoadedImageName(batchImages[0].name);
      setSourceImage(batchImages[0].img);
    }
  }, [batchImages, setSourceImage, setLoadedImageName]);

  const handleCompileGIF = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsCompiling(true);
    setIsPreviewPlaying(false);
    setCompileProgress(0);
    setCompileStatus('Initializing GIF Sequencer...');
    setGifPreviewUrl(null);

    const targetParam = gifParams.targetParam;
    const startVal = gifParams.startValue;
    const endVal = gifParams.endValue;
    const frameCount = gifParams.frameCount;

    const frames: string[] = [];

    try {
      for (let i = 0; i < frameCount; i++) {
        const frameProgress = Math.round(((i + 1) / frameCount) * 55);
        setCompileProgress(frameProgress);
        setCompileStatus(`Rendering frame ${i + 1}/${frameCount}...`);
        setFrameCountText(`Frame ${i + 1}/${frameCount}`);

        const t = frameCount > 1 ? i / (frameCount - 1) : 0;
        const currentVal = startVal + t * (endVal - startVal);

        const transientParams = {
          ...params,
          [targetParam]: currentVal,
        };

        const tempCanvas = document.createElement('canvas');
        preprocessImage(tempCanvas, transientParams);
        renderHalftone(tempCanvas, transientParams);

        frames.push(tempCanvas.toDataURL('image/png'));

        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      setCompileStatus('Assembling sequential frames...');
      setCompileProgress(65);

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
            setCompileStatus('GIF ready! Preview below.');
            setGifPreviewUrl(obj.image);
            setTimeout(() => {
              setIsCompiling(false);
              setFrameCountText('');
            }, 1500);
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
      setCompileStatus('Compilation error.');
      setIsCompiling(false);
      setFrameCountText('');
    }
  };

  const handleCompileBatchGIF = async () => {
    if (batchImages.length === 0) return;

    setIsCompiling(true);
    setIsPreviewPlaying(false);
    setCompileProgress(0);
    setCompileStatus('Rendering batch with halftone preset...');
    setGifPreviewUrl(null);

    try {
      const frames: string[] = [];
      const total = batchImages.length;

      for (let i = 0; i < total; i++) {
        const frameProgress = Math.round(((i + 1) / total) * 55);
        setCompileProgress(frameProgress);
        setCompileStatus(`Rendering halftone ${i + 1}/${total}...`);
        setFrameCountText(`Frame ${i + 1}/${total}`);

        const tempCanvas = document.createElement('canvas');
        const res = params.resolution;
        tempCanvas.width = res;
        tempCanvas.height = res;

        const srcImg = batchImages[i].img;
        setSourceImage(srcImg);
        preprocessImage(tempCanvas, { ...params });
        renderHalftone(tempCanvas, { ...params });

        frames.push(tempCanvas.toDataURL('image/png'));

        await new Promise((resolve) => setTimeout(resolve, 50));
      }

      // Restore original source image
      if (selectedBatchIndex >= 0 && selectedBatchIndex < batchImages.length) {
        setSourceImage(batchImages[selectedBatchIndex].img);
        setLoadedImageName(batchImages[selectedBatchIndex].name);
      }

      setCompileStatus('Assembling batch GIF...');
      setCompileProgress(65);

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
            setCompileStatus('Batch GIF ready! Preview available.');
            setGifPreviewUrl(obj.image);
            setTimeout(() => {
              setIsCompiling(false);
              setFrameCountText('');
            }, 1500);
          } else {
            console.error('Batch GIF compiling failed:', obj.error);
            setCompileStatus(`Failed: ${obj.error}`);
            setIsCompiling(false);
            setFrameCountText('');
          }
        },
      );
    } catch (err: any) {
      console.error('Error during batch GIF compilation:', err);
      setCompileStatus('Compilation error.');
      setIsCompiling(false);
      setFrameCountText('');
    }
  };

  const handleDownloadGifPreview = () => {
    if (!gifPreviewUrl) return;
    const link = document.createElement('a');
    link.download = `${loadedImageName.replace(/\.[^/.]+$/, '')}-animation-ashura.gif`;
    link.href = gifPreviewUrl;
    link.click();
  };

  return (
    <div
      className="flex flex-col h-screen w-screen bg-[#12151C] font-sans"
      id="ashura-applet-root"
    >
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
        batchImageCount={batchImages.length}
        onOpenImageStrip={() => setShowImageStrip(true)}
        onLoadFolder={handleLoadFolder}
      />

      <div
        className="flex-1 flex overflow-hidden w-full relative z-10"
        id="main-splits-container"
      >
        {showImageStrip && batchImages.length > 0 && (
          <ImageStrip
            batchImages={batchImages}
            selectedIndex={selectedBatchIndex}
            onSelectImage={handleSelectBatchImage}
            onLoadFolder={handleLoadFolder}
            onClearBatch={handleClearBatch}
            onClose={() => setShowImageStrip(false)}
          />
        )}

        <MainWorkspace
          params={params}
          canvasRef={canvasRef}
          onFileSelect={handleFileSelect}
          frameCountText={frameCountText}
          loadedImageName={loadedImageName}
          batchImages={batchImages}
          isPreviewPlaying={isPreviewPlaying}
          previewFrameIndex={previewFrameIndex}
          gifPreviewUrl={gifPreviewUrl}
          onClearGifPreview={() => setGifPreviewUrl(null)}
          onDownloadGifPreview={handleDownloadGifPreview}
        />

        <ControlSidebar
          params={params}
          onChange={handleParamsChange}
          onCommit={handleParamsCommit}
          gifParams={gifParams}
          onGifParamsChange={(updated) =>
            setGifParams({ ...gifParams, ...updated })
          }
          onCompileGif={handleCompileGIF}
          onCompileBatchGif={handleCompileBatchGIF}
          isCompiling={isCompiling}
          compileProgress={compileProgress}
          compileStatusMessage={compileStatus}
          presets={presets}
          onSavePreset={handleSavePreset}
          onDeletePreset={handleDeletePreset}
          batchImages={batchImages}
          gifPreviewUrl={gifPreviewUrl}
          onDownloadGifPreview={handleDownloadGifPreview}
          onClearGifPreview={() => setGifPreviewUrl(null)}
          isPreviewPlaying={isPreviewPlaying}
          onPlayPreview={handlePlayPreview}
          onPausePreview={handlePausePreview}
          onStopPreview={handleStopPreview}
        />
      </div>
    </div>
  );
}
