import React, { useRef } from 'react';
import { BatchImage } from '../../types';
import { IconUpload, IconTrash, IconPhoto, IconX } from '@tabler/icons-react';

interface ImageStripProps {
  batchImages: BatchImage[];
  selectedIndex: number;
  onSelectImage: (index: number) => void;
  onLoadFolder: (files: FileList) => void;
  onClearBatch: () => void;
  onClose: () => void;
}

export const ImageStrip: React.FC<ImageStripProps> = ({
  batchImages,
  selectedIndex,
  onSelectImage,
  onLoadFolder,
  onClearBatch,
  onClose,
}) => {
  const folderInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <aside
      className="w-48 border-r border-slate-800 bg-[#0F1219] h-full flex flex-col select-none overflow-hidden shrink-0"
      id="image-strip-panel"
    >
      <div className="p-3 border-b border-slate-800 bg-slate-950/20 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Batch Images
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onClearBatch}
              className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-slate-800/40 transition cursor-pointer"
              title="Clear all images"
            >
              <IconTrash size={12} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded text-slate-500 hover:text-white hover:bg-slate-800/40 transition cursor-pointer"
              title="Close panel"
            >
              <IconX size={12} />
            </button>
          </div>
        </div>
        <span className="text-[9px] text-slate-600 block">
          {batchImages.length} image{batchImages.length !== 1 ? 's' : ''} loaded
        </span>
        <button
          type="button"
          onClick={() => folderInputRef.current?.click()}
          className="w-full py-1.5 rounded-lg text-[10px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer flex items-center justify-center gap-1.5 border border-slate-700"
        >
          <IconUpload size={11} />
          Load Folder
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
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1.5">
        {batchImages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-slate-600">
            <IconPhoto size={24} className="mb-2 opacity-40" />
            <span className="text-[10px] text-center leading-relaxed">
              Load a folder of images to create batch GIF
            </span>
          </div>
        )}
        {batchImages.map((img, idx) => (
          <button
            key={`${img.name}-${idx}`}
            type="button"
            onClick={() => onSelectImage(idx)}
            className={`w-full rounded-lg overflow-hidden border transition cursor-pointer group relative ${
              idx === selectedIndex
                ? 'border-indigo-500 ring-1 ring-indigo-500/50'
                : 'border-slate-800 hover:border-slate-600'
            }`}
          >
            <div className="aspect-square bg-[#0B0E14] relative">
              <img
                src={img.src}
                alt={img.name}
                className="w-full h-full object-contain"
                loading="lazy"
              />
              {idx === selectedIndex && (
                <div className="absolute top-1 left-1 bg-indigo-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm">
                  ACTIVE
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-1">
                <span className="text-[8px] text-slate-300 truncate block leading-tight">
                  {img.name}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
};
