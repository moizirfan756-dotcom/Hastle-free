import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, Lock, Unlock, Maximize2 } from 'lucide-react';
import { loadImageFromFile, resizeImage, ImageMeta, ResizeResult } from '../../../lib/image/processing';
import { formatBytes } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';

export const ImageResizerTool: React.FC = () => {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageMeta, setImageMeta] = useState<ImageMeta | null>(null);
  const [targetWidth, setTargetWidth] = useState<number>(0);
  const [targetHeight, setTargetHeight] = useState<number>(0);
  const [lockAspectRatio, setLockAspectRatio] = useState<boolean>(true);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/png');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<ResizeResult | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const meta = await loadImageFromFile(file);
      setImageMeta(meta);
      setTargetWidth(meta.width);
      setTargetHeight(meta.height);

      const defaultFmt = file.type === 'image/jpeg' ? 'image/jpeg' : file.type === 'image/webp' ? 'image/webp' : 'image/png';
      setFormat(defaultFmt);

      const res = await resizeImage(meta, meta.width, meta.height, defaultFmt);
      setResult(res);
      showToast('Image loaded successfully');
    } catch (err: any) {
      showToast(err.message || 'Error loading image', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleWidthChange = (val: number) => {
    const width = Math.max(1, Math.round(val));
    setTargetWidth(width);
    if (lockAspectRatio && imageMeta) {
      const height = Math.max(1, Math.round(width / imageMeta.aspectRatio));
      setTargetHeight(height);
    }
  };

  const handleHeightChange = (val: number) => {
    const height = Math.max(1, Math.round(val));
    setTargetHeight(height);
    if (lockAspectRatio && imageMeta) {
      const width = Math.max(1, Math.round(height * imageMeta.aspectRatio));
      setTargetWidth(width);
    }
  };

  const applyPreset = (w: number, h: number) => {
    setLockAspectRatio(false);
    setTargetWidth(w);
    setTargetHeight(h);
  };

  const applyScalePreset = (percent: number) => {
    if (!imageMeta) return;
    const factor = percent / 100;
    setTargetWidth(Math.max(1, Math.round(imageMeta.width * factor)));
    setTargetHeight(Math.max(1, Math.round(imageMeta.height * factor)));
  };

  const handleApplyResize = async () => {
    if (!imageMeta) return;
    try {
      setIsProcessing(true);
      const res = await resizeImage(imageMeta, targetWidth, targetHeight, format);
      setResult(res);
      showToast('Image resized to ' + targetWidth + '×' + targetHeight + ' px');
    } catch (err: any) {
      showToast(err.message || 'Resize failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result || !imageMeta) return;
    const a = document.createElement('a');
    a.href = result.dataUrl;
    const ext = format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';
    const baseName = imageMeta.name.replace(/\.[^/.]+$/, '');
    a.download = `${baseName}-${targetWidth}x${targetHeight}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Resized image downloaded');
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
            <Maximize2 className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Select an image to resize
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Supports JPG, PNG, WebP, GIF · Pure in-browser processing
          </p>
          <div className="mt-4">
            <span className="inline-block px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors">
              Browse Image
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
            
            {/* Dimensions Input Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Width (pixels)
                </label>
                <input
                  type="number"
                  min="1"
                  max="10000"
                  value={targetWidth}
                  onChange={(e) => handleWidthChange(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-center pt-5">
                <button
                  type="button"
                  onClick={() => setLockAspectRatio(!lockAspectRatio)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    lockAspectRatio
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {lockAspectRatio ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                  <span>{lockAspectRatio ? 'Ratio Locked' : 'Ratio Unlocked'}</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Height (pixels)
                </label>
                <input
                  type="number"
                  min="1"
                  max="10000"
                  value={targetHeight}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Presets Strip */}
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Quick Size Presets
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => applyScalePreset(25)}
                  className="px-2.5 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  25%
                </button>
                <button
                  onClick={() => applyScalePreset(50)}
                  className="px-2.5 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  50%
                </button>
                <button
                  onClick={() => applyPreset(1920, 1080)}
                  className="px-2.5 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  1920×1080 (FHD)
                </button>
                <button
                  onClick={() => applyPreset(1280, 720)}
                  className="px-2.5 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  1280×720 (HD)
                </button>
                <button
                  onClick={() => applyPreset(1080, 1080)}
                  className="px-2.5 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  1080×1080 (Square)
                </button>
                <button
                  onClick={() => applyPreset(800, 600)}
                  className="px-2.5 py-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  800×600 (Web)
                </button>
              </div>
            </div>

            {/* Output format and Apply action */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Format:</span>
                {(['image/png', 'image/jpeg', 'image/webp'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md border ${
                      format === fmt
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    {fmt.replace('image/', '').toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleApplyResize}
                  disabled={isProcessing}
                  className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer"
                >
                  Apply Resize
                </button>
                <button
                  onClick={() => {
                    setImageMeta(null);
                    setResult(null);
                  }}
                  className="px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Change Photo
                </button>
              </div>
            </div>

          </div>

          {/* Preview Container */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 flex items-center justify-center min-h-[300px] max-h-[460px] overflow-hidden">
            {result && (
              <img
                src={result.dataUrl}
                alt="Resized preview"
                className="max-h-[420px] max-w-full object-contain rounded"
              />
            )}
          </div>

          {/* Details & Download Strip */}
          {result && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4 text-xs">
                <div>
                  <span className="text-slate-400">Dimensions:</span>{' '}
                  <span className="font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                    {result.width} × {result.height} px
                  </span>
                </div>
                <div>
                  <span className="text-slate-400">File Size:</span>{' '}
                  <span className="font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                    {formatBytes(result.size)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleDownload}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Resized Image</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
