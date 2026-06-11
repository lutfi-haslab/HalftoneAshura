import React from 'react';
import { GifEngineParams, AnimatableParam, BatchImage } from '../../types';
import { SliderInput } from '../Shared/SliderInput';
import {
  IconMovie,
  IconLoader2,
  IconPlayerPlay,
  IconPlayerPause,
  IconPlayerStop,
  IconPhoto,
} from '@tabler/icons-react';

interface GifEngineProps {
  gifParams: GifEngineParams;
  onGifParamsChange: (updated: Partial<GifEngineParams>) => void;
  onCompileTrigger: () => void;
  onCompileBatchGif?: () => void;
  isCompiling: boolean;
  compileProgress: number;
  compileStatusMessage: string;
  batchImages: BatchImage[];
  gifPreviewUrl: string | null;
  onDownloadGifPreview: () => void;
  onClearGifPreview: () => void;
  isPreviewPlaying: boolean;
  onPlayPreview: () => void;
  onPausePreview: () => void;
  onStopPreview: () => void;
}

const ANIMATABLE_OPTIONS: {
  value: AnimatableParam;
  label: string;
  min: number;
  max: number;
  unit: string;
}[] = [
  {
    value: 'rotation',
    label: 'Grid Rotation Angle',
    min: -180,
    max: 180,
    unit: '\u00b0',
  },
  { value: 'spacing', label: 'Grid Node Spacing', min: 4, max: 40, unit: 'px' },
  { value: 'contrast', label: 'Contrast Boost', min: -100, max: 100, unit: '' },
  { value: 'gamma', label: 'Gamma Curve', min: 0.1, max: 3.0, unit: '' },
  { value: 'blur', label: 'Gaussian Blur', min: 0, max: 30, unit: 'px' },
  { value: 'maxSize', label: 'Element Max Size', min: 2, max: 30, unit: 'px' },
  {
    value: 'stipplingPoints',
    label: 'Stippling Point Density',
    min: 1000,
    max: 20000,
    unit: ' pts',
  },
  {
    value: 'shiftX',
    label: 'Shift Translate X',
    min: -40,
    max: 40,
    unit: 'px',
  },
];

export const GifEngine: React.FC<GifEngineProps> = ({
  gifParams,
  onGifParamsChange,
  onCompileTrigger,
  onCompileBatchGif,
  isCompiling,
  compileProgress,
  compileStatusMessage,
  batchImages = [],
  gifPreviewUrl,
  onDownloadGifPreview,
  onClearGifPreview,
  isPreviewPlaying,
  onPlayPreview,
  onPausePreview,
  onStopPreview,
}) => {
  const [gifMode, setGifMode] = React.useState<'param' | 'batch'>('param');
  const batchImageCount = batchImages.length;

  const selectedConfig =
    ANIMATABLE_OPTIONS.find((opt) => opt.value === gifParams.targetParam) ||
    ANIMATABLE_OPTIONS[0];

  return (
    <div className="space-y-3" id="gif-animator-panel">
      {/* GIF Mode Selector */}
      <div className="flex flex-col space-y-1">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setGifMode('param')}
            className={`py-1.5 rounded-lg text-[10px] font-bold transition cursor-pointer border ${
              gifMode === 'param'
                ? 'bg-orange-950/40 border-orange-800/50 text-orange-400'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            <IconMovie size={12} className="inline mr-1" />
            Param Anim
          </button>
          <button
            type="button"
            onClick={() => setGifMode('batch')}
            className={`py-1.5 rounded-lg text-[10px] font-bold transition cursor-pointer border ${
              gifMode === 'batch'
                ? 'bg-orange-950/40 border-orange-800/50 text-orange-400'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
          >
            <IconPhoto size={12} className="inline mr-1" />
            Batch Images
          </button>
        </div>
        {gifMode === 'batch' && batchImageCount === 0 && (
          <span className="text-[9px] text-amber-500 mt-1">
            Load a folder of images using the top navbar first
          </span>
        )}
      </div>

      {gifMode === 'param' && (
        <>
          <div className="flex flex-col space-y-1">
            <label
              htmlFor="gif-target-param"
              className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1"
            >
              Target Parameter
            </label>
            <select
              id="gif-target-param"
              value={gifParams.targetParam}
              onChange={(e) => {
                const val = e.target.value as AnimatableParam;
                const config =
                  ANIMATABLE_OPTIONS.find((opt) => opt.value === val) ||
                  ANIMATABLE_OPTIONS[0];
                onGifParamsChange({
                  targetParam: val,
                  startValue: config.min,
                  endValue: config.max,
                });
              }}
              className="text-xs bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-orange-500/50 w-full cursor-pointer"
            >
              {ANIMATABLE_OPTIONS.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  className="bg-slate-900 text-slate-200"
                >
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-3 bg-slate-950/20 p-2 rounded-lg border border-slate-800">
            <SliderInput
              id="startValue"
              label="Start"
              value={gifParams.startValue}
              min={selectedConfig.min}
              max={selectedConfig.max}
              step={selectedConfig.value === 'gamma' ? 0.1 : 1}
              unit={selectedConfig.unit}
              onChange={(val) => onGifParamsChange({ startValue: val })}
            />
            <SliderInput
              id="endValue"
              label="End"
              value={gifParams.endValue}
              min={selectedConfig.min}
              max={selectedConfig.max}
              step={selectedConfig.value === 'gamma' ? 0.1 : 1}
              unit={selectedConfig.unit}
              onChange={(val) => onGifParamsChange({ endValue: val })}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <SliderInput
              id="frame-count"
              label="Frames"
              value={gifParams.frameCount}
              min={8}
              max={32}
              step={2}
              unit=""
              onChange={(val) => onGifParamsChange({ frameCount: val })}
            />
            <SliderInput
              id="delay-fps"
              label="Speed"
              value={gifParams.fps}
              min={4}
              max={24}
              step={1}
              unit=" fps"
              onChange={(val) => onGifParamsChange({ fps: val })}
            />
          </div>

          <div className="text-[9px] text-slate-500 bg-orange-950/10 px-2 py-1.5 rounded space-y-0.5">
            <div className="flex justify-between">
              <span>Delay:</span>
              <span className="font-mono text-orange-400">
                {Math.round(1000 / gifParams.fps)}ms
              </span>
            </div>
            <div className="flex justify-between">
              <span>Duration:</span>
              <span className="font-mono text-orange-400">
                {(gifParams.frameCount / gifParams.fps).toFixed(1)}s
              </span>
            </div>
          </div>
        </>
      )}

      {gifMode === 'batch' && (
        <div className="space-y-3">
          <SliderInput
            id="batch-delay-fps"
            label="Playback Speed"
            value={gifParams.fps}
            min={1}
            max={30}
            step={1}
            unit=" fps"
            onChange={(val) => onGifParamsChange({ fps: val })}
          />
          <div className="text-[9px] text-slate-500 bg-orange-950/10 px-2 py-1.5 rounded space-y-0.5">
            <div className="flex justify-between">
              <span>Images:</span>
              <span className="font-mono text-orange-400">
                {batchImageCount} frames
              </span>
            </div>
            <div className="flex justify-between">
              <span>Duration:</span>
              <span className="font-mono text-orange-400">
                {(batchImageCount / gifParams.fps).toFixed(1)}s
              </span>
            </div>
          </div>

          {/* Preview Playback Controls */}
          {batchImageCount > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={isPreviewPlaying ? onPausePreview : onPlayPreview}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition cursor-pointer border ${
                  isPreviewPlaying
                    ? 'bg-rose-950/40 border-rose-800/50 text-rose-400'
                    : 'bg-emerald-950/40 border-emerald-800/50 text-emerald-400'
                }`}
              >
                {isPreviewPlaying ? (
                  <>
                    <IconPlayerPause size={12} />
                    Pause Preview
                  </>
                ) : (
                  <>
                    <IconPlayerPlay size={12} />
                    Play Preview
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onStopPreview}
                className="py-1.5 px-2.5 rounded-lg text-[10px] font-bold bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <IconPlayerStop size={12} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Compile button */}
      <button
        type="button"
        disabled={isCompiling || (gifMode === 'batch' && batchImageCount === 0)}
        onClick={
          gifMode === 'batch' && onCompileBatchGif
            ? onCompileBatchGif
            : onCompileTrigger
        }
        className={`w-full py-2 rounded-lg font-bold text-[10px] flex items-center justify-center gap-1.5 transition cursor-pointer ${
          isCompiling || (gifMode === 'batch' && batchImageCount === 0)
            ? 'bg-orange-950/20 text-orange-500/50 border border-orange-950/40 cursor-not-allowed'
            : 'bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 border border-orange-500/20'
        }`}
        id="compile-gif-action-button"
      >
        {isCompiling ? (
          <>
            <IconLoader2 size={14} className="animate-spin text-orange-400" />
            <span>Processing...</span>
          </>
        ) : (
          <>
            <IconMovie size={14} />
            <span>
              {gifMode === 'batch'
                ? `Compile Batch GIF`
                : 'Compile Animated GIF'}
            </span>
          </>
        )}
      </button>

      {/* Progress */}
      {isCompiling && (
        <div className="space-y-1">
          <div className="flex justify-between text-[9px] font-bold text-orange-500">
            <span>{compileStatusMessage}</span>
            <span>{compileProgress}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
            <div
              className="bg-orange-500 h-1 rounded-full transition-all duration-150"
              style={{ width: `${compileProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* GIF preview link */}
      {gifPreviewUrl && !isCompiling && (
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-emerald-400 font-bold">
            GIF ready!
          </span>
          <button
            type="button"
            onClick={onDownloadGifPreview}
            className="flex-1 py-1.5 rounded-lg text-[9px] font-bold flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white transition cursor-pointer"
          >
            <IconLoader2 size={10} />
            Download
          </button>
          <button
            type="button"
            onClick={onClearGifPreview}
            className="text-[9px] text-slate-500 hover:text-white transition cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
};
