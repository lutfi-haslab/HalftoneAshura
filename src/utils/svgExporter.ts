/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HalftoneParams } from '../types';

export function exportToSVG(
  params: HalftoneParams,
  srcW: number,
  srcH: number,
  srcPixels: Uint8ClampedArray,
): string {
  const res = params.resolution;

  // 1. Build SVG header
  let svg = `<?xml version="1.0" encoding="utf-8"?>\n`;
  svg += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${res} ${res}" width="${res}" height="${res}">\n`;

  // Background rect
  svg += `  <rect width="100%" height="100%" fill="${params.backgroundColor}" />\n`;

  // Group with anti-aliasing configurations
  svg += `  <g style="shape-rendering: ${params.edgeSmoothing ? 'geometricPrecision' : 'crispEdges'};">\n`;

  // Sampling assistant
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

    let normalized = val / 255;
    if (params.invertSampling) {
      normalized = 1.0 - normalized;
    }

    if (a === 0) {
      normalized = params.invertSampling ? 1.0 : 0.0;
    }

    return {
      value: normalized,
      color: `rgb(${r},${g},${b})`,
    };
  };

  // Helper to construct elements
  const addSvgShape = (
    cx: number,
    cy: number,
    value: number,
    sampleColor: string,
  ) => {
    if (value <= 0.005) return;
    const rawSize = params.minSize + (params.maxSize - params.minSize) * value;
    if (rawSize <= 0.1) return;

    let fill = params.foregroundColor;
    if (params.paletteMode === 'sampled') {
      fill = sampleColor;
    }

    const r = rawSize / 2;
    const rot = params.rotation;

    switch (params.elementShape) {
      case 'square':
        if (rot !== 0) {
          svg += `    <rect x="-${r}" y="-${r}" width="${rawSize}" height="${rawSize}" fill="${fill}" transform="translate(${cx}, ${cy}) rotate(${rot})" />\n`;
        } else {
          svg += `    <rect x="${cx - r}" y="${cy - r}" width="${rawSize}" height="${rawSize}" fill="${fill}" />\n`;
        }
        break;
      case 'triangle':
        if (rot !== 0) {
          svg += `    <polygon points="0,-${r} ${r},${r} -${r},${r}" fill="${fill}" transform="translate(${cx}, ${cy}) rotate(${rot})" />\n`;
        } else {
          svg += `    <polygon points="${cx},${cy - r} ${cx + r},${cy + r} ${cx - r},${cy + r}" fill="${fill}" />\n`;
        }
        break;
      case 'cross':
        const thickness = Math.max(1, rawSize * 0.25);
        svg += `    <g fill="${fill}" transform="translate(${cx}, ${cy}) rotate(${rot})">
          <rect x="-${r}" y="-${thickness / 2}" width="${rawSize}" height="${thickness}" />
          <rect x="-${thickness / 2}" y="-${r}" width="${thickness}" height="${rawSize}" />
        </g>\n`;
        break;
      case 'line-width':
        svg += `    <line x1="${cx - params.spacing / 2}" y1="${cy}" x2="${cx + params.spacing / 2}" y2="${cy}" stroke="${fill}" stroke-width="${rawSize}" stroke-linecap="round" transform="rotate(${rot}, ${cx}, ${cy})" />\n`;
        break;
      case 'circle':
      default:
        svg += `    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" />\n`;
        break;
    }
  };

  // Run the grid processing matching hook loops
  if (params.stipplingActive) {
    const count = params.stipplingPoints;
    if (params.stipplingDistribution === 'voronoi') {
      const phi = (1 + Math.sqrt(5)) / 2;
      for (let i = 0; i < count; i++) {
        const rFactor = Math.sqrt(i / count) * (res * 0.49);
        const theta = i * 2 * Math.PI * phi;
        const cx = res / 2 + rFactor * Math.cos(theta) + params.shiftX;
        const cy = res / 2 + rFactor * Math.sin(theta) + params.shiftY;

        if (cx >= 0 && cx < res && cy >= 0 && cy < res) {
          const { value, color } = samplePixel(cx, cy);
          addSvgShape(cx, cy, value, color);
        }
      }
    } else if (params.stipplingDistribution === 'ordered') {
      const ditherSpacing = params.spacing * 1.4;
      const totalRows = Math.floor(res / ditherSpacing) + 2;
      const totalCols = Math.floor(res / ditherSpacing) + 2;

      for (let rIdx = -1; rIdx < totalRows; rIdx++) {
        for (let cIdx = -1; cIdx < totalCols; cIdx++) {
          const noiseX = Math.sin(rIdx * 12.9898 + cIdx * 78.233) * 43758.5453;
          const jitterX = (noiseX - Math.floor(noiseX)) * ditherSpacing * 0.4;
          const noiseY = Math.sin(rIdx * 78.233 + cIdx * 12.9898) * 43758.5453;
          const jitterY = (noiseY - Math.floor(noiseY)) * ditherSpacing * 0.4;

          const cx = cIdx * ditherSpacing + jitterX + params.shiftX;
          const cy = rIdx * ditherSpacing + jitterY + params.shiftY;

          if (cx >= 0 && cx < res && cy >= 0 && cy < res) {
            const { value, color } = samplePixel(cx, cy);
            addSvgShape(cx, cy, value, color);
          }
        }
      }
    } else {
      let seed = 42;
      const randomSeed = () => {
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
      };

      for (let i = 0; i < count; i++) {
        const cx = randomSeed() * res + params.shiftX;
        const cy = randomSeed() * res + params.shiftY;

        if (cx >= 0 && cx < res && cy >= 0 && cy < res) {
          const { value, color } = samplePixel(cx, cy);
          addSvgShape(cx, cy, value, color);
        }
      }
    }
  } else {
    // Standard Coordinate grid modes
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
          const angle = (j * Math.PI * 2) / nodesOnRing + rotRad;
          const nx = cx + rRad * Math.cos(angle);
          const ny = cy + rRad * Math.sin(angle);

          if (nx >= 0 && nx < res && ny >= 0 && ny < res) {
            const { value, color } = samplePixel(nx, ny);
            addSvgShape(nx, ny, value, color);
          }
        }
      }
    } else if (params.gridType === 'ring') {
      const cx = res / 2 + params.shiftX;
      const cy = res / 2 + params.shiftY;
      const maxRadius = res * 0.72;

      let spiralTheta = 0;
      let spiralR = S / 2;

      while (spiralR < maxRadius) {
        const nx = cx + spiralR * Math.cos(spiralTheta + rotRad);
        const ny = cy + spiralR * Math.sin(spiralTheta + rotRad);

        if (nx >= 0 && nx < res && ny >= 0 && ny < res) {
          const { value, color } = samplePixel(nx, ny);
          addSvgShape(nx, ny, value, color);
        }

        const stepSize = S;
        spiralTheta += stepSize / spiralR;
        spiralR += (stepSize * 0.15) / (2 * Math.PI);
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
        params.gridType === 'hexagonal' ? S * (Math.sqrt(3) / 2) : S;

      const startY = Math.floor(minCoord / rowHeight) * rowHeight;
      const endY = Math.ceil(maxCoord / rowHeight) * rowHeight;

      for (let gy = startY; gy <= endY; gy += rowHeight) {
        const ryIdx = Math.round(gy / rowHeight);
        const hexOffsetX =
          params.gridType === 'hexagonal' && Math.abs(ryIdx) % 2 === 1
            ? S / 2
            : 0;

        for (let gx = startX; gx <= endX; gx += S) {
          const actualX = gx + hexOffsetX + params.shiftX;
          const actualY = gy + params.shiftY;

          const rx = actualX * cosR - actualY * sinR + res / 2;
          const ry = actualX * sinR + actualY * cosR + res / 2;

          if (rx >= 0 && rx < res && ry >= 0 && ry < res) {
            const { value, color } = samplePixel(rx, ry);
            addSvgShape(rx, ry, value, color);
          }
        }
      }
    }
  }

  svg += `  </g>\n`;
  svg += `</svg>\n`;
  return svg;
}
