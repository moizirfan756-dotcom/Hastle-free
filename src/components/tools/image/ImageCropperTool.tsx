import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, RefreshCw, Crop as CropIcon, Check } from 'lucide-react';
import { loadImageFromFile, cropImage, ImageMeta, ResizeResult } from '../../../lib/image/processing';
import { formatBytes } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';

type AspectPreset = 'free' | '1:1' | '4:3' | '16:9' | '9:16' | '3:2';

export const ImageCropperTool: React.FC = () => {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [imageMeta, setImageMeta] = useState<ImageMeta | null>(null);
  const [aspect, setAspect] = useState<AspectPreset>('free');
  const [cropBox, setCropBox] = useState<{ x: number; y: number; width: number; height: number }>({
    x: 10,
    y: 10,
    width: 80,
    height: 80,
  }); // Stored as percentage of displayed image
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number; boxX: number; boxY: number }>({ x: 0, y: 0, boxX: 0, boxY: 0 });
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [croppedResult, setCroppedResult] = useState<ResizeResult | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const meta = await loadImageFromFile(file);
      setImageMeta(meta);
      setCropBox({ x: 10, y: 10, width: 80, height: 80 });
      setCroppedResult(null);
      showToast('Image loaded. Drag the crop box to frame your shot.');
    } catch (err: any) {
      showToast(err.message || 'Failed to open image', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const applyPreset = (preset: AspectPreset) => {
    setAspect(preset);
    if (preset === 'free') return;

    let targetRatio = 1;
    if (preset === '1:1') targetRatio = 1;
    else if (preset === '4:3') targetRatio = 4 / 3;
    else if (preset === '16:9') targetRatio = 16 / 9;
    else if (preset === '9:16') targetRatio = 9 / 16;
    else if (preset === '3:2') targetRatio = 3 / 2;

    if (!imageMeta) return;

    // Adjust crop box keeping center
    const curW = 70;
    const curH = curW / (targetRatio / imageMeta.aspectRatio);
    const safeH = Math.min(90, Math.max(20, curH));
    const safeW = Math.min(90, Math.max(20, safeH * (targetRatio / imageMeta.aspectRatio)));

    setCropBox({
      x: (100 - safeW) / 2,
      y: (100 - safeH) / 2,
      width: safeW,
      height: safeH,
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      boxX: cropBox.x,
      boxY: cropBox.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const deltaX = ((e.clientX - dragStart.x) / rect.width) * 100;
    const deltaY = ((e.clientY - dragStart.y) / rect.height) * 100;

    const newX = Math.max(0, Math.min(100 - cropBox.width, dragStart.boxX + deltaX));
    const newY = Math.max(0, Math.min(100 - cropBox.height, dragStart.boxY + deltaY));

    setCropBox((prev) => ({ ...prev, x: newX, y: newY }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleExecuteCrop = async () => {
    if (!imageMeta) return;
    try {
      setIsProcessing(true);
      const pixelX = (cropBox.x / 100) * imageMeta.width;
      const pixelY = (cropBox.y / 100) * imageMeta.height;
      const pixelW = (cropBox.width / 100) * imageMeta.width;
      const pixelH = (cropBox.height / 100) * imageMeta.height;

      const res = await cropImage(imageMeta, {
        x: pixelX,
        y: pixelY,
        width: pixelW,
        height: pixelH,
      });

      setCroppedResult(res);
      showToast('Image cropped successfully');
    } catch (err: any) {
      showToast(err.message || 'Crop failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!croppedResult || !imageMeta) return;
    const a = document.createElement('a');
    a.href = croppedResult.dataUrl;
    const baseName = imageMeta.name.replace(/\.[^/.]+$/, '');
    a.download = `${baseName}-cropped.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Cropped photo downloaded');
  };

  return (
    <div className="space-y-6">
      {!imageMeta ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-900/50"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center mb-4">
            <CropIcon className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Select an image to crop
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Interactive visual cropping with square, story, landscape & freeform modes
          </p>
          <div className="mt-4">
            <span className="inline-block px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors">
              Browse Image
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Aspect Ratio Toolbar */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">
                Aspect Ratio:
              </span>
              {[
                { id: 'free', label: 'Freeform' },
                { id: '1:1', label: '1:1 Square' },
                { id: '4:3', label: '4:3 Standard' },
                { id: '16:9', label: '16:9 Landscape' },
                { id: '9:16', label: '9:16 Story' },
                { id: '3:2', label: '3:2 Photo' },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p.id as AspectPreset)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    aspect === p.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExecuteCrop}
                disabled={isProcessing}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <CropIcon className="w-3.5 h-3.5" />
                <span>Crop Selection</span>
              </button>
              <button
                onClick={() => {
                  setImageMeta(null);
                  setCroppedResult(null);
                }}
                className="px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Interactive Crop Frame Canvas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Drag Frame to Position Crop
              </div>
              <div
                ref={containerRef}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                className="relative select-none rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden flex items-center justify-center p-2 min-h-[320px] max-h-[460px]"
              >
                <div className="relative inline-block max-w-full max-h-full">
                  <img
                    ref={imgRef}
                    src={imageMeta.dataUrl}
                    alt="Original for crop"
                    className="max-h-[400px] max-w-full object-contain pointer-events-none"
                  />
                  {/* Overlay Dimmer */}
                  <div className="absolute inset-0 bg-black/40 pointer-events-none" />

                  {/* Active Crop Box */}
                  <div
                    onMouseDown={handleMouseDown}
                    style={{
                      left: `${cropBox.x}%`,
                      top: `${cropBox.y}%`,
                      width: `${cropBox.width}%`,
                      height: `${cropBox.height}%`,
                    }}
                    className="absolute border-2 border-white shadow-2xl cursor-move bg-transparent"
                  >
                    {/* Grid rule lines */}
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none">
                      <div className="border-r border-b border-white/30" />
                      <div className="border-r border-b border-white/30" />
                      <div className="border-b border-white/30" />
                      <div className="border-r border-b border-white/30" />
                      <div className="border-r border-b border-white/30" />
                      <div className="border-b border-white/30" />
                      <div className="border-r border-white/30" />
                      <div className="border-r border-white/30" />
                      <div />
                    </div>

                    {/* Corner Handles */}
                    <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border border-slate-900 rounded-xs" />
                    <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border border-slate-900 rounded-xs" />
                    <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border border-slate-900 rounded-xs" />
                    <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border border-slate-900 rounded-xs" />
                  </div>
                </div>
              </div>
            </div>

            {/* Cropped Preview Column */}
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Cropped Output Preview
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 flex flex-col items-center justify-center min-h-[320px] max-h-[460px] overflow-hidden">
                {croppedResult ? (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    <img
                      src={croppedResult.dataUrl}
                      alt="Cropped output"
                      className="max-h-[320px] max-w-full object-contain rounded shadow-md"
                    />
                    <div className="mt-3 text-xs text-slate-300 font-mono tabular-nums">
                      {croppedResult.width} × {croppedResult.height} px ({formatBytes(croppedResult.size)})
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-slate-500">
                    <CropIcon className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="text-xs">Position the crop box and click &ldquo;Crop Selection&rdquo;</p>
                  </div>
                )}
              </div>

              {croppedResult && (
                <div className="mt-4">
                  <button
                    onClick={handleDownload}
                    className="w-full flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Cropped Photo</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
