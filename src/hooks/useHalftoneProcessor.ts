/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { HalftoneParams } from '../types';

export function useHalftoneProcessor() {
  const [sourceImage, setSourceImage] = useState<HTMLImageElement | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadedImageName, setLoadedImageName] = useState<string>(
    'Default Template: Geometric Character',
  );

  // Keep raw buffers to avoid re-rendering
  const originalCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const processedDataRef = useRef<{
    width: number;
    height: number;
    data: Uint8ClampedArray;
  } | null>(null);

  // Helper: Generates a high-fidelity vector template portrait directly onto a canvas
  const generateDefaultGraphic = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      width: number,
      height: number,
      type: 'character' | 'mandala' | 'pattern',
    ) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      if (type === 'character') {
        // Draw a highly stylish, high-contrast digital character face (like an anime/geometric avatar)

        // Background abstract shapes
        ctx.fillStyle = '#f3f4f6';
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, width * 0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#e5e7eb';
        ctx.beginPath();
        ctx.moveTo(width * 0.1, height * 0.9);
        ctx.lineTo(width * 0.9, height * 0.9);
        ctx.lineTo(width * 0.5, height * 0.3);
        ctx.closePath();
        ctx.fill();

        // Neck and shoulders
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.moveTo(width * 0.35, height * 0.7);
        ctx.lineTo(width * 0.65, height * 0.7);
        ctx.lineTo(width * 0.75, height * 0.95);
        ctx.lineTo(width * 0.25, height * 0.95);
        ctx.closePath();
        ctx.fill();

        // Collar
        ctx.fillStyle = '#4b5563';
        ctx.beginPath();
        ctx.moveTo(width * 0.35, height * 0.7);
        ctx.lineTo(width * 0.5, height * 0.82);
        ctx.lineTo(width * 0.65, height * 0.7);
        ctx.lineTo(width * 0.5, height * 0.73);
        ctx.closePath();
        ctx.fill();

        // Face
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = 'rgba(0,0,0,0.15)';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.moveTo(width * 0.3, height * 0.4);
        ctx.lineTo(width * 0.7, height * 0.4);
        ctx.lineTo(width * 0.65, height * 0.68);
        ctx.lineTo(width * 0.5, height * 0.78);
        ctx.lineTo(width * 0.35, height * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0; // reset

        // Hair (sharp, styled locks like Ashura style)
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(width * 0.25, height * 0.42);
        ctx.lineTo(width * 0.38, height * 0.18);
        ctx.lineTo(width * 0.45, height * 0.32);
        ctx.lineTo(width * 0.55, height * 0.12);
        ctx.lineTo(width * 0.62, height * 0.3);
        ctx.lineTo(width * 0.75, height * 0.22);
        ctx.lineTo(width * 0.72, height * 0.48);
        ctx.lineTo(width * 0.78, height * 0.55);
        ctx.lineTo(width * 0.65, height * 0.52);
        ctx.lineTo(width * 0.48, height * 0.65);
        ctx.lineTo(width * 0.32, height * 0.51);
        ctx.lineTo(width * 0.22, height * 0.54);
        ctx.closePath();
        ctx.fill();

        // Side burn hairs
        ctx.beginPath();
        ctx.moveTo(width * 0.28, height * 0.45);
        ctx.lineTo(width * 0.24, height * 0.6);
        ctx.lineTo(width * 0.32, height * 0.5);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(width * 0.72, height * 0.45);
        ctx.lineTo(width * 0.76, height * 0.6);
        ctx.lineTo(width * 0.68, height * 0.5);
        ctx.closePath();
        ctx.fill();

        // Cool high-contrast sunglasses/googles (Strap + polygon lenses)
        ctx.fillStyle = '#dc2626'; // Vibrant red
        ctx.beginPath();
        ctx.moveTo(width * 0.31, height * 0.45);
        ctx.lineTo(width * 0.48, height * 0.44);
        ctx.lineTo(width * 0.47, height * 0.54);
        ctx.lineTo(width * 0.34, height * 0.55);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(width * 0.52, height * 0.44);
        ctx.lineTo(width * 0.69, height * 0.45);
        ctx.lineTo(width * 0.66, height * 0.55);
        ctx.lineTo(width * 0.53, height * 0.54);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#000000'; // dark bridge
        ctx.fillRect(width * 0.47, height * 0.47, width * 0.06, height * 0.04);

        // Cheek details (lines)
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(width * 0.35, height * 0.62);
        ctx.lineTo(width * 0.4, height * 0.64);
        ctx.moveTo(width * 0.65, height * 0.62);
        ctx.lineTo(width * 0.6, height * 0.64);
        ctx.stroke();

        // Sharp shadow/shading on face
        ctx.fillStyle = '#dbeafe'; // cool tint
        ctx.beginPath();
        ctx.moveTo(width * 0.5, height * 0.44);
        ctx.lineTo(width * 0.65, height * 0.68);
        ctx.lineTo(width * 0.5, height * 0.78);
        ctx.closePath();
        ctx.fill();

        // Redraw eyes over shading
        ctx.fillStyle = '#1e1b4b';
        ctx.beginPath();
        ctx.moveTo(width * 0.33, height * 0.47);
        ctx.lineTo(width * 0.46, height * 0.46);
        ctx.lineTo(width * 0.45, height * 0.52);
        ctx.lineTo(width * 0.35, height * 0.53);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(width * 0.54, height * 0.46);
        ctx.lineTo(width * 0.67, height * 0.47);
        ctx.lineTo(width * 0.65, height * 0.53);
        ctx.lineTo(width * 0.55, height * 0.52);
        ctx.closePath();
        ctx.fill();

        // Highlights
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(width * 0.38, height * 0.49, width * 0.02, 0, Math.PI * 2);
        ctx.arc(width * 0.59, height * 0.49, width * 0.02, 0, Math.PI * 2);
        ctx.fill();

        // Mouth
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(width * 0.45, height * 0.66);
        ctx.lineTo(width * 0.55, height * 0.66);
        ctx.stroke();
      } else if (type === 'mandala') {
        // Concentic intricate circles and rays
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;

        // Draw beautiful geometric starburst
        for (let i = 0; i < 36; i++) {
          const angle = (i * Math.PI) / 18;
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(
            cx + Math.cos(angle) * width * 0.45,
            cy + Math.sin(angle) * height * 0.45,
          );
          ctx.stroke();

          ctx.strokeStyle = 'rgba(59, 130, 246, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(
            cx + Math.cos(angle + 0.05) * width * 0.4,
            cy + Math.sin(angle + 0.05) * height * 0.4,
          );
          ctx.stroke();
        }

        // Render concentric shapes
        for (let r = 50; r < width * 0.45; r += 50) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();

          // Polygon points
          ctx.fillStyle = '#ef4444';
          const numPts = 12;
          for (let j = 0; j < numPts; j++) {
            const a = (j * Math.PI * 2) / numPts + r;
            ctx.beginPath();
            ctx.arc(
              cx + Math.cos(a) * r,
              cy + Math.sin(a) * r,
              8,
              0,
              Math.PI * 2,
            );
            ctx.fill();
          }
        }

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, 35, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Swirly elegant gradients
        const grad = ctx.createRadialGradient(
          width * 0.3,
          height * 0.3,
          50,
          width * 0.5,
          height * 0.5,
          width * 0.6,
        );
        grad.addColorStop(0, '#f8fafc');
        grad.addColorStop(0.3, '#3b82f6');
        grad.addColorStop(0.7, '#1d4ed8');
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        // Contrast wave
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(width * 0.7, height * 0.7, width * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    [],
  );

  // Preprocess the source and create ImageData
  const preprocessImage = useCallback(
    (
      canvas: HTMLCanvasElement,
      params: HalftoneParams,
      forceGraphicType?: 'character' | 'mandala' | 'pattern',
    ) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const res = params.resolution;
      canvas.width = res;
      canvas.height = res;

      // Draw either loaded image or generate default graphic
      if (sourceImage && !forceGraphicType) {
        // Fit to cover/contain/square on offscreen raw canvas
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, res, res);

        const imgW = sourceImage.width;
        const imgH = sourceImage.height;
        const imgRatio = imgW / imgH;

        let drawW = res;
        let drawH = res;
        let drawX = 0;
        let drawY = 0;

        if (params.fitMode === 'contain') {
          if (imgRatio > 1) {
            drawH = res / imgRatio;
            drawY = (res - drawH) / 2;
          } else {
            drawW = res * imgRatio;
            drawX = (res - drawW) / 2;
          }
        } else if (params.fitMode === 'cover') {
          if (imgRatio > 1) {
            drawW = res * imgRatio;
            drawX = (res - drawW) / 2;
          } else {
            drawH = res / imgRatio;
            drawY = (res - drawH) / 2;
          }
        } else if (params.fitMode === 'original') {
          // Keep original aspect ratio bounds
          drawW = imgW < res ? imgW : res;
          drawH = drawW / imgRatio;
          drawX = (res - drawW) / 2;
          drawY = (res - drawH) / 2;
        }

        ctx.drawImage(sourceImage, drawX, drawY, drawW, drawH);
      } else {
        const type = forceGraphicType || 'character';
        generateDefaultGraphic(ctx, res, res, type);
      }

      // Apply pre-processing filters (Blur, Gamma, Contrast, Clamp, Background Removal)
      const imgData = ctx.getImageData(0, 0, res, res);
      const data = imgData.data;

      // 1. Optional Blur (Box Blur helper for velocity)
      if (params.blur > 0) {
        boxBlur(data, res, res, params.blur);
      }

      // 1b. Advanced Pre-Pass High-Pass Sharpen Filter
      if (params.sharpenAmount > 0) {
        const temp = new Uint8ClampedArray(data);
        const w = res;
        const h = res;
        const k = params.sharpenAmount;
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = (y * w + x) * 4;
            for (let c = 0; c < 3; c++) {
              const currentVal = temp[idx + c];
              const topVal = temp[((y - 1) * w + x) * 4 + c];
              const bottomVal = temp[((y + 1) * w + x) * 4 + c];
              const leftVal = temp[(y * w + x - 1) * 4 + c];
              const rightVal = temp[(y * w + x + 1) * 4 + c];

              // Laplacian high-pass kernel difference
              const laplacian =
                4 * currentVal - topVal - bottomVal - leftVal - rightVal;
              data[idx + c] = Math.max(
                0,
                Math.min(255, currentVal + k * laplacian),
              );
            }
          }
        }
      }

      // 2. Adjust contrast, gamma, and clamping values
      const contrastFactor =
        (259 * (params.contrast + 255)) / (255 * (259 - params.contrast));
      const gamma = params.gamma;
      const lClamp = params.clampLow;
      const hClamp = params.clampHigh;

      for (let i = 0; i < data.length; i += 4) {
        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];

        // Basic contrast adjustment
        r = Math.max(0, Math.min(255, contrastFactor * (r - 128) + 128));
        g = Math.max(0, Math.min(255, contrastFactor * (g - 128) + 128));
        b = Math.max(0, Math.min(255, contrastFactor * (b - 128) + 128));

        // Gamma correction (normalize to 0..1 first)
        let rn = Math.pow(r / 255, gamma) * 255;
        let gn = Math.pow(g / 255, gamma) * 255;
        let bn = Math.pow(b / 255, gamma) * 255;

        // Clamping math
        const lThreshold = lClamp * 255;
        const hThreshold = hClamp * 255;

        const clampChannel = (val: number) => {
          if (val <= lThreshold) return 0;
          if (val >= hThreshold) return 255;
          // Rescale intermediate
          if (hThreshold === lThreshold) return val;
          return ((val - lThreshold) / (hThreshold - lThreshold)) * 255;
        };

        data[i] = clampChannel(rn);
        data[i + 1] = clampChannel(gn);
        data[i + 2] = clampChannel(bn);
      }

      ctx.putImageData(imgData, 0, 0);
      processedDataRef.current = {
        width: res,
        height: res,
        data,
      };
    },
    [sourceImage, generateDefaultGraphic],
  );

  // Alpha background remover threshold utility mapping
  const applyBackgroundRemover = useCallback((alphaThreshold: number) => {
    if (!processedDataRef.current) return;
    const { data } = processedDataRef.current;

    // Convert near-white and similar colors to pure transparent
    // Also thresholds existant alpha channel
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      // Calculate closeness to white
      const isNearWhite =
        r > alphaThreshold && g > alphaThreshold && b > alphaThreshold;
      if (isNearWhite) {
        data[i + 3] = 0; // Set Alpha to 0
      }
    }
  }, []);

  // Primary Renderer
  const renderHalftone = useCallback(
    (targetCanvas: HTMLCanvasElement, params: HalftoneParams) => {
      const ctx = targetCanvas.getContext('2d', { alpha: false });
      if (!ctx || !processedDataRef.current) return;

      const res = params.resolution;
      targetCanvas.width = res;
      targetCanvas.height = res;

      // Apply primary background color
      if (!params.transparent) {
        ctx.fillStyle = params.backgroundColor;
        ctx.fillRect(0, 0, res, res);
      } else {
        ctx.clearRect(0, 0, res, res);
      }

      // Save context for smooth transforms
      ctx.imageSmoothingEnabled = params.edgeSmoothing;

      const {
        width: srcW,
        height: srcH,
        data: srcPixels,
      } = processedDataRef.current;

      // Helper: apply grid swirl and check radius bounds
      const transformGridCoords = (ax: number, ay: number) => {
        if (params.gridRadius && params.gridRadius !== 1) {
          const rDist = Math.sqrt(ax * ax + ay * ay);
          if (rDist > (res / 2) * params.gridRadius) {
            return null; // outside bounds
          }
        }

        let coordinateX = ax;
        let coordinateY = ay;

        if (params.gridSwirl && params.gridSwirl !== 0) {
          const rDist = Math.sqrt(ax * ax + ay * ay);
          if (rDist > 0) {
            const theta = Math.atan2(ay, ax);
            const swirlAngle = params.gridSwirl * (rDist / (res / 2));
            coordinateX = rDist * Math.cos(theta + swirlAngle);
            coordinateY = rDist * Math.sin(theta + swirlAngle);
          }
        }

        return { x: coordinateX, y: coordinateY };
      };

      const applyWaveModulation = (val: number) => {
        let waveVal = val;
        if (params.sampleSawtooth && params.sampleSawtooth !== 1) {
          const freq = params.sampleSawtooth;
          waveVal = waveVal * freq - Math.floor(waveVal * freq);
        }
        if (params.sampleTriangleWave && params.sampleTriangleWave !== 1) {
          const freq = params.sampleTriangleWave;
          const phase = waveVal * freq - 0.5;
          waveVal = 2 * Math.abs(phase - Math.floor(phase) - 0.5);
        }
        return waveVal;
      };

      // Fast pixel sampler with custom transfer curves
      const samplePixel = (px: number, py: number) => {
        const xIdx = Math.floor(Math.max(0, Math.min(srcW - 1, px)));
        const yIdx = Math.floor(Math.max(0, Math.min(srcH - 1, py)));
        const offset = (yIdx * srcW + xIdx) * 4;

        const r = srcPixels[offset];
        const g = srcPixels[offset + 1];
        const b = srcPixels[offset + 2];
        const a = srcPixels[offset + 3];

        let val = 0;
        switch (params.sourceChannel) {
          case 'red':
            val = r;
            break;
          case 'green':
            val = g;
            break;
          case 'blue':
            val = b;
            break;
          case 'alpha':
            val = a;
            break;
          case 'luminance':
          default:
            val = 0.299 * r + 0.587 * g + 0.114 * b;
            break;
        }

        // Normalized [0, 1]
        let normalized = val / 255;
        if (params.invertSampling) {
          normalized = 1.0 - normalized;
        }

        if (a === 0) {
          normalized = params.invertSampling ? 1.0 : 0.0;
        }

        // Transfer curve calculation
        let waveVal = applyWaveModulation(normalized);
        let finalVal = waveVal;
        if (params.transferCurve === 'sigmoid') {
          finalVal = 1 / (1 + Math.exp(-10 * (waveVal - 0.5)));
        } else if (params.transferCurve === 'exponential') {
          finalVal = Math.pow(waveVal, 2.2);
        } else if (params.transferCurve === 'step') {
          finalVal = waveVal < 0.5 ? 0.0 : 1.0;
        }

        return {
          value: finalVal,
          color: `rgb(${r},${g},${b})`,
        };
      };

      // Helper: Draws single shape element at layout position
      const drawShape = (
        x: number,
        y: number,
        value: number,
        sampleColor: string,
        shapeStyleOverride?: string,
        colorOverride?: string,
      ) => {
        if (value <= 0.005) return; // ignore completely empty

        // Element Size calculation relative to luminosity and bounds
        const rawSize =
          params.minSize + (params.maxSize - params.minSize) * value;
        if (rawSize <= 0.1) return;

        ctx.save();
        ctx.translate(x, y);

        // Rotational modifier for lines & shapes on grids
        let glyphRotation = params.rotation;
        if (params.rotationTracking === 'brightness') {
          glyphRotation = params.rotation + (1 - value) * 180;
        } else if (params.rotationTracking === 'radial_center') {
          const cx = res / 2;
          const cy = res / 2;
          glyphRotation =
            (Math.atan2(y - cy, x - cx) * 180) / Math.PI + params.rotation;
        }

        ctx.rotate((glyphRotation * Math.PI) / 180);

        // Color selection
        let fillStyle = colorOverride || params.foregroundColor;
        if (!colorOverride) {
          if (
            params.paletteMode === 'sampled' ||
            params.renderMode === 'sampled_original'
          ) {
            fillStyle = sampleColor;
          } else if (
            params.paletteMode === 'duotone' ||
            params.renderMode === 'duotone'
          ) {
            fillStyle = params.invertOutput
              ? params.backgroundColor
              : params.foregroundColor;
          }
        }

        ctx.fillStyle = fillStyle;
        ctx.strokeStyle = fillStyle;
        ctx.globalAlpha = params.alpha ?? 1;

        if (params.shade > 0) {
          const darkFactor = 1 - params.shade;
          const parsed = fillStyle.match(/(\d+)/g);
          if (parsed && parsed.length >= 3) {
            const sr = Math.round(parseInt(parsed[0]) * darkFactor);
            const sg = Math.round(parseInt(parsed[1]) * darkFactor);
            const sb = Math.round(parseInt(parsed[2]) * darkFactor);
            const shadedColor = `rgb(${sr},${sg},${sb})`;
            ctx.fillStyle = shadedColor;
            ctx.strokeStyle = shadedColor;
          } else if (fillStyle.startsWith('#') && fillStyle.length >= 7) {
            const hex = fillStyle.substring(1);
            const hr = Math.round(
              parseInt(hex.substring(0, 2), 16) * darkFactor,
            );
            const hg = Math.round(
              parseInt(hex.substring(2, 4), 16) * darkFactor,
            );
            const hb = Math.round(
              parseInt(hex.substring(4, 6), 16) * darkFactor,
            );
            const shadedColor = `rgb(${hr},${hg},${hb})`;
            ctx.fillStyle = shadedColor;
            ctx.strokeStyle = shadedColor;
          }
        }

        // Render shape definitions
        ctx.beginPath();
        ctx.lineWidth = params.shapeLineWidth || 0.75;
        const r = rawSize / 2;
        const styleType = shapeStyleOverride || params.elementShape;

        switch (styleType) {
          case 'square':
            if (params.shapeOutline) {
              ctx.strokeRect(-r, -r, rawSize, rawSize);
            } else {
              ctx.fillRect(-r, -r, rawSize, rawSize);
            }
            break;
          case 'triangle':
            ctx.moveTo(0, -r);
            ctx.lineTo(r, r);
            ctx.lineTo(-r, r);
            ctx.closePath();
            if (params.shapeOutline) {
              ctx.stroke();
            } else {
              ctx.fill();
            }
            break;
          case 'cross':
            const thickness = Math.max(1, rawSize * 0.25);
            if (params.shapeOutline) {
              ctx.strokeRect(-r, -thickness / 2, rawSize, thickness);
              ctx.strokeRect(-thickness / 2, -r, thickness, rawSize);
            } else {
              ctx.fillRect(-r, -thickness / 2, rawSize, thickness);
              ctx.fillRect(-thickness / 2, -r, thickness, rawSize);
            }
            break;
          case 'line-width':
            ctx.lineWidth = rawSize;
            ctx.lineCap = 'round';
            ctx.strokeStyle = fillStyle;
            ctx.beginPath();
            ctx.moveTo(-params.spacing / 2, 0);
            ctx.lineTo(params.spacing / 2, 0);
            ctx.stroke();
            break;
          case 'hexagon':
            for (let i = 0; i < 6; i++) {
              const angle = (i * Math.PI) / 3;
              const hx = r * Math.cos(angle);
              const hy = r * Math.sin(angle);
              if (i === 0) ctx.moveTo(hx, hy);
              else ctx.lineTo(hx, hy);
            }
            ctx.closePath();
            if (params.shapeOutline) {
              ctx.stroke();
            } else {
              ctx.fill();
            }
            break;
          case 'circle':
          default:
            ctx.arc(0, 0, r, 0, Math.PI * 2);
            if (params.shapeOutline) {
              ctx.stroke();
            } else {
              ctx.fill();
            }
            break;
        }

        ctx.restore();
      };

      // Deterministic jitter hash
      const getJitterVal = (gx: number, gy: number, scale: number) => {
        const noise = Math.sin(gx * 12.9898 + gy * 78.233) * 43758.5453;
        return (noise - Math.floor(noise) - 0.5) * scale;
      };

      // Apply rendering blend modes
      let targetBlendMode: GlobalCompositeOperation = 'source-over';
      if (params.blendMode === 'multiply') targetBlendMode = 'multiply';
      else if (params.blendMode === 'screen') targetBlendMode = 'screen';
      else if (params.blendMode === 'overlay') targetBlendMode = 'overlay';

      ctx.globalCompositeOperation = targetBlendMode;

      // --- CASE A: Multi-Pass Decompose Channel Loop ---
      if (params.decompose) {
        const passes: { name: string; color: string; angle: number }[] = [];
        if (params.channel1 && params.channel1 !== 'None') {
          passes.push({
            name: params.channel1.toLowerCase(),
            color: params.color1,
            angle: params.rotation,
          });
        }
        if (params.channel2 && params.channel2 !== 'None') {
          passes.push({
            name: params.channel2.toLowerCase(),
            color: params.color2,
            angle: params.rotation + 30,
          });
        }
        if (params.channel3 && params.channel3 !== 'None') {
          passes.push({
            name: params.channel3.toLowerCase(),
            color: params.color3,
            angle: params.rotation + 60,
          });
        }

        let isBgDark = true;
        if (params.backgroundColor.startsWith('#')) {
          const hex = params.backgroundColor.substring(1);
          if (hex.length === 6) {
            const r = parseInt(hex.substring(0, 2), 16);
            const g = parseInt(hex.substring(2, 4), 16);
            const b = parseInt(hex.substring(4, 6), 16);
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            isBgDark = luminance < 0.5;
          } else if (hex.length === 3) {
            const r = parseInt(hex.charAt(0) + hex.charAt(0), 16);
            const g = parseInt(hex.charAt(1) + hex.charAt(1), 16);
            const b = parseInt(hex.charAt(2) + hex.charAt(2), 16);
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            isBgDark = luminance < 0.5;
          }
        }
        ctx.globalCompositeOperation = isBgDark ? 'screen' : 'multiply';

        passes.forEach((pass) => {
          const passRotRad = (pass.angle * Math.PI) / 180;
          const cosR = Math.cos(passRotRad);
          const sinR = Math.sin(passRotRad);

          const diagonal = Math.ceil(Math.sqrt(2) * res);
          const minCoord = -diagonal / 2;
          const maxCoord = diagonal / 2;

          const S = params.spacing;
          const startX = Math.floor(minCoord / S) * S;
          const endX = Math.ceil(maxCoord / S) * S;
          const rowHeight =
            (params.gridType === 'hexagonal' ? S * (Math.sqrt(3) / 2) : S) *
            params.aspectRatio;

          const startY = Math.floor(minCoord / rowHeight) * rowHeight;
          const endY = Math.ceil(maxCoord / rowHeight) * rowHeight;

          for (let gy = startY; gy <= endY; gy += rowHeight) {
            const ryIdx = Math.round(gy / rowHeight);
            const hexOffsetX =
              params.gridType === 'hexagonal' && Math.abs(ryIdx) % 2 === 1
                ? S / 2
                : 0;

            for (let gx = startX; gx <= endX; gx += S) {
              let actualX = gx + hexOffsetX + params.shiftX;
              let actualY = gy + params.shiftY;

              if (params.jitter > 0) {
                const jitterScale = S * params.jitter * 0.5;
                actualX += getJitterVal(gx, gy, jitterScale);
                actualY += getJitterVal(gx + 1, gy + 1, jitterScale);
              }

              const transformed = transformGridCoords(actualX, actualY);
              if (!transformed) continue;
              const rx = transformed.x * cosR - transformed.y * sinR + res / 2;
              const ry = transformed.x * sinR + transformed.y * cosR + res / 2;

              if (rx >= 0 && rx < res && ry >= 0 && ry < res) {
                const xIdx = Math.floor(Math.max(0, Math.min(srcW - 1, rx)));
                const yIdx = Math.floor(Math.max(0, Math.min(srcH - 1, ry)));
                const offset = (yIdx * srcW + xIdx) * 4;

                const pr = srcPixels[offset] / 255;
                const pg = srcPixels[offset + 1] / 255;
                const pb = srcPixels[offset + 2] / 255;
                const pa = srcPixels[offset + 3];

                if (pa === 0) continue;

                let channelVal = 0;
                const chanName = pass.name;
                if (chanName === 'red') {
                  channelVal = pr;
                } else if (chanName === 'green') {
                  channelVal = pg;
                } else if (chanName === 'blue') {
                  channelVal = pb;
                } else if (chanName === 'cyan') {
                  channelVal = 1 - pr;
                } else if (chanName === 'magenta') {
                  channelVal = 1 - pg;
                } else if (chanName === 'yellow') {
                  channelVal = 1 - pb;
                } else if (chanName === 'black') {
                  channelVal = 1 - (0.299 * pr + 0.587 * pg + 0.114 * pb);
                } else if (chanName === 'luminance') {
                  channelVal = 0.299 * pr + 0.587 * pg + 0.114 * pb;
                } else if (chanName === 'alpha') {
                  channelVal = pa / 255;
                }

                if (params.invertSampling) {
                  channelVal = 1 - channelVal;
                }

                let waveVal = applyWaveModulation(channelVal);
                let finalVal = waveVal;
                if (params.transferCurve === 'sigmoid') {
                  finalVal = 1 / (1 + Math.exp(-10 * (waveVal - 0.5)));
                } else if (params.transferCurve === 'exponential') {
                  finalVal = Math.pow(waveVal, 2.2);
                } else if (params.transferCurve === 'step') {
                  finalVal = waveVal < 0.5 ? 0.0 : 1.0;
                }

                drawShape(
                  rx,
                  ry,
                  finalVal,
                  pass.color,
                  params.elementShape,
                  pass.color,
                );
              }
            }
          }
        });
      } else if (
        params.channelMode === 'cmyk' ||
        params.renderMode === 'cmyk_screen'
      ) {
        // --- CASE B: Multi-Pass CMYK Screen Printing Offset Loop ---
        const passes = [
          { name: 'cyan', angle: 15, color: '#00FFFF' },
          { name: 'magenta', angle: 75, color: '#FF00FF' },
          { name: 'yellow', angle: 0, color: '#FFFF00' },
          { name: 'black', angle: 45, color: '#000000' },
        ];

        ctx.globalCompositeOperation = 'multiply';

        passes.forEach((pass) => {
          const passRotRad = (pass.angle * Math.PI) / 180;
          const cosR = Math.cos(passRotRad);
          const sinR = Math.sin(passRotRad);

          const diagonal = Math.ceil(Math.sqrt(2) * res);
          const minCoord = -diagonal / 2;
          const maxCoord = diagonal / 2;

          const S = params.spacing;
          const startX = Math.floor(minCoord / S) * S;
          const endX = Math.ceil(maxCoord / S) * S;
          const rowHeight =
            (params.gridType === 'hexagonal' ? S * (Math.sqrt(3) / 2) : S) *
            params.aspectRatio;

          const startY = Math.floor(minCoord / rowHeight) * rowHeight;
          const endY = Math.ceil(maxCoord / rowHeight) * rowHeight;

          for (let gy = startY; gy <= endY; gy += rowHeight) {
            const ryIdx = Math.round(gy / rowHeight);
            const hexOffsetX =
              params.gridType === 'hexagonal' && Math.abs(ryIdx) % 2 === 1
                ? S / 2
                : 0;

            for (let gx = startX; gx <= endX; gx += S) {
              let actualX = gx + hexOffsetX + params.shiftX;
              let actualY = gy + params.shiftY;

              if (params.jitter > 0) {
                const jitterScale = S * params.jitter * 0.5;
                actualX += getJitterVal(gx, gy, jitterScale);
                actualY += getJitterVal(gx + 1, gy + 1, jitterScale);
              }

              const transformed = transformGridCoords(actualX, actualY);
              if (!transformed) continue;
              const rx = transformed.x * cosR - transformed.y * sinR + res / 2;
              const ry = transformed.x * sinR + transformed.y * cosR + res / 2;

              if (rx >= 0 && rx < res && ry >= 0 && ry < res) {
                const xIdx = Math.floor(Math.max(0, Math.min(srcW - 1, rx)));
                const yIdx = Math.floor(Math.max(0, Math.min(srcH - 1, ry)));
                const offset = (yIdx * srcW + xIdx) * 4;

                const pr = srcPixels[offset] / 255;
                const pg = srcPixels[offset + 1] / 255;
                const pb = srcPixels[offset + 2] / 255;
                const pa = srcPixels[offset + 3];

                if (pa === 0) continue;

                const kComp = 1 - Math.max(pr, pg, pb);
                let channelVal = 0;
                if (pass.name === 'cyan') {
                  channelVal = kComp === 1 ? 0 : (1 - pr - kComp) / (1 - kComp);
                } else if (pass.name === 'magenta') {
                  channelVal = kComp === 1 ? 0 : (1 - pg - kComp) / (1 - kComp);
                } else if (pass.name === 'yellow') {
                  channelVal = kComp === 1 ? 0 : (1 - pb - kComp) / (1 - kComp);
                } else {
                  channelVal = kComp;
                }

                if (params.invertSampling) {
                  channelVal = 1 - channelVal;
                }

                let waveVal = applyWaveModulation(channelVal);
                let finalVal = waveVal;
                if (params.transferCurve === 'sigmoid') {
                  finalVal = 1 / (1 + Math.exp(-10 * (waveVal - 0.5)));
                } else if (params.transferCurve === 'exponential') {
                  finalVal = Math.pow(waveVal, 2.2);
                } else if (params.transferCurve === 'step') {
                  finalVal = waveVal < 0.5 ? 0.0 : 1.0;
                }

                drawShape(
                  rx,
                  ry,
                  finalVal,
                  pass.color,
                  params.elementShape,
                  pass.color,
                );
              }
            }
          }
        });

        // --- CASE B: Multi-Pass RGB Split Color separation ---
      } else if (params.channelMode === 'rgb_split') {
        const passes = [
          { name: 'red', angle: 0, color: '#FF0000' },
          { name: 'green', angle: 30, color: '#00FF00' },
          { name: 'blue', angle: 60, color: '#0000FF' },
        ];

        ctx.globalCompositeOperation = 'screen';

        passes.forEach((pass) => {
          const passRotRad = (pass.angle * Math.PI) / 180;
          const cosR = Math.cos(passRotRad);
          const sinR = Math.sin(passRotRad);

          const diagonal = Math.ceil(Math.sqrt(2) * res);
          const minCoord = -diagonal / 2;
          const maxCoord = diagonal / 2;

          const S = params.spacing;
          const startX = Math.floor(minCoord / S) * S;
          const endX = Math.ceil(maxCoord / S) * S;
          const rowHeight =
            (params.gridType === 'hexagonal' ? S * (Math.sqrt(3) / 2) : S) *
            params.aspectRatio;

          const startY = Math.floor(minCoord / rowHeight) * rowHeight;
          const endY = Math.ceil(maxCoord / rowHeight) * rowHeight;

          for (let gy = startY; gy <= endY; gy += rowHeight) {
            const ryIdx = Math.round(gy / rowHeight);
            const hexOffsetX =
              params.gridType === 'hexagonal' && Math.abs(ryIdx) % 2 === 1
                ? S / 2
                : 0;

            for (let gx = startX; gx <= endX; gx += S) {
              let actualX = gx + hexOffsetX + params.shiftX;
              let actualY = gy + params.shiftY;

              if (params.jitter > 0) {
                const jitterScale = S * params.jitter * 0.5;
                actualX += getJitterVal(gx, gy, jitterScale);
                actualY += getJitterVal(gx + 1, gy + 1, jitterScale);
              }

              const transformed = transformGridCoords(actualX, actualY);
              if (!transformed) continue;
              const rx = transformed.x * cosR - transformed.y * sinR + res / 2;
              const ry = transformed.x * sinR + transformed.y * cosR + res / 2;

              if (rx >= 0 && rx < res && ry >= 0 && ry < res) {
                const xIdx = Math.floor(Math.max(0, Math.min(srcW - 1, rx)));
                const yIdx = Math.floor(Math.max(0, Math.min(srcH - 1, ry)));
                const offset = (yIdx * srcW + xIdx) * 4;

                const pr = srcPixels[offset] / 255;
                const pg = srcPixels[offset + 1] / 255;
                const pb = srcPixels[offset + 2] / 255;
                const pa = srcPixels[offset + 3];

                if (pa === 0) continue;

                let channelVal = 0;
                if (pass.name === 'red') channelVal = pr;
                else if (pass.name === 'green') channelVal = pg;
                else if (pass.name === 'blue') channelVal = pb;

                if (params.invertSampling) {
                  channelVal = 1 - channelVal;
                }

                let waveVal = applyWaveModulation(channelVal);
                let finalVal = waveVal;
                if (params.transferCurve === 'sigmoid') {
                  finalVal = 1 / (1 + Math.exp(-10 * (waveVal - 0.5)));
                } else if (params.transferCurve === 'exponential') {
                  finalVal = Math.pow(waveVal, 2.2);
                } else if (params.transferCurve === 'step') {
                  finalVal = waveVal < 0.5 ? 0.0 : 1.0;
                }

                drawShape(
                  rx,
                  ry,
                  finalVal,
                  pass.color,
                  params.elementShape,
                  pass.color,
                );
              }
            }
          }
        });

        // --- CASE C: Standard Single-Pass Rendering Layouts ---
      } else {
        if (params.stipplingActive) {
          const count = params.stipplingPoints;

          if (params.stipplingDistribution === 'voronoi') {
            const phi = (1 + Math.sqrt(5)) / 2;
            for (let i = 0; i < count; i++) {
              const rFactor = Math.sqrt(i / count) * (res * 0.49);
              const theta = i * 2 * Math.PI * phi;

              let cx = res / 2 + rFactor * Math.cos(theta) + params.shiftX;
              let cy = res / 2 + rFactor * Math.sin(theta) + params.shiftY;

              if (params.jitter > 0) {
                const jitterScale = params.spacing * params.jitter * 0.5;
                cx += getJitterVal(i, 0, jitterScale);
                cy += getJitterVal(0, i, jitterScale);
              }

              if (cx >= 0 && cx < res && cy >= 0 && cy < res) {
                const { value, color } = samplePixel(cx, cy);
                drawShape(cx, cy, value, color);
              }
            }
          } else if (params.stipplingDistribution === 'ordered') {
            const ditherSpacing = params.spacing * 1.4;
            const totalRows = Math.floor(res / ditherSpacing) + 2;
            const totalCols = Math.floor(res / ditherSpacing) + 2;

            for (let rIdx = -1; rIdx < totalRows; rIdx++) {
              for (let cIdx = -1; cIdx < totalCols; cIdx++) {
                const noiseX =
                  Math.sin(rIdx * 12.9898 + cIdx * 78.233) * 43758.5453;
                const jitterX =
                  (noiseX - Math.floor(noiseX)) * ditherSpacing * 0.4;

                const noiseY =
                  Math.sin(rIdx * 78.233 + cIdx * 12.9898) * 43758.5453;
                const jitterY =
                  (noiseY - Math.floor(noiseY)) * ditherSpacing * 0.4;

                let cx = cIdx * ditherSpacing + jitterX + params.shiftX;
                let cy = rIdx * ditherSpacing + jitterY + params.shiftY;

                if (params.jitter > 0) {
                  const jitterScale = params.spacing * params.jitter * 0.5;
                  cx += getJitterVal(rIdx, cIdx, jitterScale);
                  cy += getJitterVal(cIdx, rIdx, jitterScale);
                }

                if (cx >= 0 && cx < res && cy >= 0 && cy < res) {
                  const { value, color } = samplePixel(cx, cy);
                  drawShape(cx, cy, value, color);
                }
              }
            }
          } else {
            // deterministic seed
            let seed = 42;
            const randomSeed = () => {
              const x = Math.sin(seed++) * 10000;
              return x - Math.floor(x);
            };

            for (let i = 0; i < count; i++) {
              let cx = randomSeed() * res + params.shiftX;
              let cy = randomSeed() * res + params.shiftY;

              if (params.jitter > 0) {
                const jitterScale = params.spacing * params.jitter * 0.3;
                cx += getJitterVal(i, seed, jitterScale);
                cy += getJitterVal(seed, i, jitterScale);
              }

              if (cx >= 0 && cx < res && cy >= 0 && cy < res) {
                const { value, color } = samplePixel(cx, cy);
                drawShape(cx, cy, value, color);
              }
            }
          }
        } else {
          const S = params.spacing;
          const rotRad = (params.rotation * Math.PI) / 180;

          if (params.gridType === 'radial') {
            const cx = res / 2 + params.shiftX;
            const cy = res / 2 + params.shiftY;
            const maxRadius = res * 0.8;

            for (let rRad = S; rRad < maxRadius; rRad += S) {
              const circumference = 2 * Math.PI * rRad;
              const nodesOnRing = Math.floor(circumference / S);

              for (let j = 0; j < nodesOnRing; j++) {
                let angle = (j * Math.PI * 2) / nodesOnRing + rotRad;

                let nx = cx + rRad * Math.cos(angle);
                let ny = cy + rRad * Math.sin(angle);

                if (params.jitter > 0) {
                  const jitterScale = S * params.jitter * 0.5;
                  nx += getJitterVal(rRad, j, jitterScale);
                  ny += getJitterVal(j, rRad, jitterScale);
                }

                if (nx >= 0 && nx < res && ny >= 0 && ny < res) {
                  const { value, color } = samplePixel(nx, ny);
                  drawShape(nx, ny, value, color);
                }
              }
            }
          } else if (params.gridType === 'ring') {
            const cx = res / 2 + params.shiftX;
            const cy = res / 2 + params.shiftY;
            const maxRadius = res * 0.72;

            let spiralTheta = 0;
            let spiralR = S / 2;
            let loopCount = 0;

            while (spiralR < maxRadius) {
              let nx = cx + spiralR * Math.cos(spiralTheta + rotRad);
              let ny = cy + spiralR * Math.sin(spiralTheta + rotRad);

              if (params.jitter > 0) {
                const jitterScale = S * params.jitter * 0.5;
                nx += getJitterVal(loopCount, 0, jitterScale);
                ny += getJitterVal(0, loopCount, jitterScale);
              }

              if (nx >= 0 && nx < res && ny >= 0 && ny < res) {
                const { value, color } = samplePixel(nx, ny);
                drawShape(nx, ny, value, color);
              }

              const stepSize = S;
              spiralTheta += stepSize / spiralR;
              spiralR += (stepSize * 0.15) / (2 * Math.PI);
              loopCount++;
            }
          } else {
            const cosR = Math.cos(rotRad);
            const sinR = Math.sin(rotRad);

            const diagonal = Math.ceil(Math.sqrt(2) * res);
            const minCoord = -diagonal / 2;
            const maxCoord = diagonal / 2;

            const startX = Math.floor(minCoord / S) * S;
            const endX = Math.ceil(maxCoord / S) * S;
            const rowHeight =
              (params.gridType === 'hexagonal' ? S * (Math.sqrt(3) / 2) : S) *
              params.aspectRatio;

            const startY = Math.floor(minCoord / rowHeight) * rowHeight;
            const endY = Math.ceil(maxCoord / rowHeight) * rowHeight;

            for (let gy = startY; gy <= endY; gy += rowHeight) {
              const ryIdx = Math.round(gy / rowHeight);
              const hexOffsetX =
                params.gridType === 'hexagonal' && Math.abs(ryIdx) % 2 === 1
                  ? S / 2
                  : 0;

              for (let gx = startX; gx <= endX; gx += S) {
                let actualX = gx + hexOffsetX + params.shiftX;
                let actualY = gy + params.shiftY;

                if (params.jitter > 0) {
                  const jitterScale = S * params.jitter * 0.5;
                  actualX += getJitterVal(gx, gy, jitterScale);
                  actualY += getJitterVal(gx + 1, gy + 1, jitterScale);
                }

                const transformed = transformGridCoords(actualX, actualY);
                if (!transformed) continue;
                const rx =
                  transformed.x * cosR - transformed.y * sinR + res / 2;
                const ry =
                  transformed.x * sinR + transformed.y * cosR + res / 2;

                if (rx >= 0 && rx < res && ry >= 0 && ry < res) {
                  const { value, color } = samplePixel(rx, ry);
                  drawShape(rx, ry, value, color);
                }
              }
            }
          }
        }
      }
    },
    [],
  );

  // Blur pixel logic helper (Box Blur algorithm for instant runtime speeds)
  const boxBlur = (
    pixels: Uint8ClampedArray,
    w: number,
    h: number,
    radius: number,
  ) => {
    const len = w * h;
    const r = Math.floor(radius);
    if (r <= 0) return;

    // Horizonal pass
    const temp = new Uint8ClampedArray(pixels.length);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sumR = 0,
          sumG = 0,
          sumB = 0,
          sumA = 0;
        let count = 0;
        for (let dx = -r; dx <= r; dx++) {
          const nx = x + dx;
          if (nx >= 0 && nx < w) {
            const idx = (y * w + nx) * 4;
            sumR += pixels[idx];
            sumG += pixels[idx + 1];
            sumB += pixels[idx + 2];
            sumA += pixels[idx + 3];
            count++;
          }
        }
        const targetIdx = (y * w + x) * 4;
        temp[targetIdx] = sumR / count;
        temp[targetIdx + 1] = sumG / count;
        temp[targetIdx + 2] = sumB / count;
        temp[targetIdx + 3] = sumA / count;
      }
    }

    // Vertical pass back
    for (let x = 0; x < w; x++) {
      for (let y = 0; y < h; y++) {
        let sumR = 0,
          sumG = 0,
          sumB = 0,
          sumA = 0;
        let count = 0;
        for (let dy = -r; dy <= r; dy++) {
          const ny = y + dy;
          if (ny >= 0 && ny < h) {
            const idx = (ny * w + x) * 4;
            sumR += temp[idx];
            sumG += temp[idx + 1];
            sumB += temp[idx + 2];
            sumA += temp[idx + 3];
            count++;
          }
        }
        const targetIdx = (y * w + x) * 4;
        pixels[targetIdx] = sumR / count;
        pixels[targetIdx + 1] = sumG / count;
        pixels[targetIdx + 2] = sumB / count;
        pixels[targetIdx + 3] = sumA / count;
      }
    }
  };

  return {
    sourceImage,
    setSourceImage,
    loadedImageName,
    setLoadedImageName,
    isProcessing,
    preprocessImage,
    applyBackgroundRemover,
    renderHalftone,
  };
}
