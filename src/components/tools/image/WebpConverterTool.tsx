import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, Sliders, Sparkles } from 'lucide-react';
import { loadImageFromFile, compressImage, ImageMeta, CompressResult } from '../../../lib/image/processing';
import { formatBytes } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';

export const WebpConverterTool: React.FC = () => {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageMeta, setImageMeta] = useState<ImageMeta | null>(null);
  const [quality, setQuality] = useState<number>(85);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<CompressResult | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const meta = await loadImageFromFile(file);
      setImageMeta(meta);

      const res = await compressImage(meta, quality, 'image/webp');
      setResult(res);
      showToast('Image converted to WebP successfully');
    } catch (err: any) {
      showToast(err.message || 'Conversion failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleQualityChange = async (newQuality: number) => {
    setQuality(newQuality);
    if (!imageMeta) return;

    try {
      setIsProcessing(true);
      const res = await compressImage(imageMeta, newQuality, 'image/webp');
      setResult(res);
    } catch (err: any) {
      showToast(err.message || 'Error updating quality', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!result || !imageMeta) return;
    const a = document.createElement('a');
    a.href = result.dataUrl;
    const baseName = imageMeta.name.replace(/\.[^/.]+$/, '');
    a.download = `${baseName}.webp`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('WebP image downloaded');
  };

  const handleReset = () => {
    setImageMeta(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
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
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Upload an image to convert to WebP
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Convert JPG, PNG, BMP, or GIF to next-generation WebP format
          </p>
          <div className="mt-4">
            <span className="inline-block px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors">
              Choose Image
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Quality Slider Bar */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="w-full sm:max-w-md">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  WebP Compression Quality
                </span>
                <span className="font-mono tabular-nums">{quality}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => handleQualityChange(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Select Different File</span>
            </button>
          </div>

          {/* Stats Bar */}
          {result && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">Original Size</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                  {formatBytes(imageMeta.size)}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">WebP Size</span>
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
                  {formatBytes(result.size)}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">Reduction</span>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
                  {result.savingsPercentage > 0 ? `-${result.savingsPercentage}%` : '0%'}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">Dimensions</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                  {imageMeta.width} × {imageMeta.height}
                </span>
              </div>
            </div>
          )}

          {/* Preview Canvas */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 flex items-center justify-center min-h-[300px] max-h-[460px] overflow-hidden">
            {result && (
              <img
                src={result.dataUrl}
                alt="WebP converted preview"
                className="max-h-[420px] max-w-full object-contain rounded"
              />
            )}
          </div>

          {/* Download Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-500">
              Format: <span className="font-semibold text-slate-700 dark:text-slate-300">WEBP (Lossy/Lossless)</span>
            </div>
            <button
              onClick={handleDownload}
              disabled={!result || isProcessing}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Download WebP Image</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
