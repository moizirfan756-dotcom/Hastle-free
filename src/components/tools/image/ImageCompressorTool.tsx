import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, Sliders, Eye } from 'lucide-react';
import { loadImageFromFile, compressImage, ImageMeta, CompressResult } from '../../../lib/image/processing';
import { formatBytes } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';
import { useLanguage } from '../../../lib/i18n/LanguageContext';

export const ImageCompressorTool: React.FC = () => {
  const { showToast } = useToast();
  const { t } = useLanguage();
  const ui = t.toolUI.imageCompressor;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageMeta, setImageMeta] = useState<ImageMeta | null>(null);
  const [quality, setQuality] = useState<number>(80);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<CompressResult | null>(null);
  const [viewMode, setViewMode] = useState<'compressed' | 'split'>('compressed');
  const [splitPos, setSplitPos] = useState<number>(50);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const meta = await loadImageFromFile(file);
      setImageMeta(meta);

      // Default format to input format or jpeg
      const defaultFormat = file.type === 'image/png' ? 'image/png' : file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
      setFormat(defaultFormat);

      const res = await compressImage(meta, quality, defaultFormat);
      setResult(res);
      showToast(ui.toastLoaded);
    } catch (err: any) {
      showToast(err.message || 'Failed to process image', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRecompress = async (newQuality: number, newFormat: 'image/jpeg' | 'image/png' | 'image/webp') => {
    if (!imageMeta) return;
    try {
      setIsProcessing(true);
      const res = await compressImage(imageMeta, newQuality, newFormat);
      setResult(res);
    } catch (err: any) {
      showToast(err.message || 'Compression failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      try {
        setIsProcessing(true);
        const meta = await loadImageFromFile(file);
        setImageMeta(meta);
        const res = await compressImage(meta, quality, format);
        setResult(res);
        showToast(ui.toastLoaded);
      } catch (err: any) {
        showToast(err.message || 'Could not load image', 'error');
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const handleDownload = () => {
    if (!result || !imageMeta) return;
    const a = document.createElement('a');
    a.href = result.dataUrl;
    const extension = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
    const baseName = imageMeta.name.replace(/\.[^/.]+$/, '');
    a.download = `${baseName}-compressed.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(ui.toastDownloaded);
  };

  const handleReset = () => {
    setImageMeta(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {!imageMeta ? (
        /* Upload Area */
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-900/50"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center mb-4">
            <Upload className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {ui.uploadTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {ui.uploadSubtitle}
          </p>
          <div className="mt-4">
            <span className="inline-block px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors">
              {ui.selectFileBtn}
            </span>
          </div>
        </div>
      ) : (
        /* Active Workspace */
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            {/* Quality Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  {ui.qualityLabel}
                </span>
                <span className="font-mono tabular-nums">{quality}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                value={quality}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setQuality(val);
                  handleRecompress(val, format);
                }}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>5%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Output Format */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {ui.outputFormat}
              </label>
              <div className="grid grid-cols-3 gap-1">
                {(['image/jpeg', 'image/png', 'image/webp'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => {
                      setFormat(fmt);
                      handleRecompress(quality, fmt);
                    }}
                    className={`py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      format === fmt
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {fmt.replace('image/', '').toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Comparison Mode & Actions */}
            <div className="flex items-end justify-between md:justify-end gap-2">
              <button
                onClick={() => setViewMode(viewMode === 'compressed' ? 'split' : 'compressed')}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{viewMode === 'split' ? ui.viewCompressed : ui.viewSplit}</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{ui.resetBtn}</span>
              </button>
            </div>
          </div>

          {/* Stats Summary Strip */}
          {result && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">{ui.originalSize}</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                  {formatBytes(imageMeta.size)}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">{ui.compressedSize}</span>
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
                  {formatBytes(result.size)}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">{ui.savedLabel}</span>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
                  {result.savingsPercentage > 0 ? `-${result.savingsPercentage}%` : '0%'}
                </span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-800">
                <span className="text-[11px] text-slate-400 block">px</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white font-mono tabular-nums">
                  {imageMeta.width} × {imageMeta.height}
                </span>
              </div>
            </div>
          )}

          {/* Image Preview Canvas */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden flex items-center justify-center min-h-[300px] max-h-[500px]">
            {result && viewMode === 'split' ? (
              /* Interactive Split Slider */
              <div className="relative w-full h-[400px] select-none overflow-hidden">
                <img
                  src={imageMeta.dataUrl}
                  alt="Original preview"
                  className="absolute inset-0 w-full h-full object-contain"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${splitPos}%` }}
                >
                  <img
                    src={result.dataUrl}
                    alt="Compressed preview"
                    className="absolute inset-0 w-full h-full object-contain max-w-none"
                    style={{ width: '100%', height: '100%' }}
                  />
                </div>
                {/* Split line */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize flex items-center justify-center"
                  style={{ left: `calc(${splitPos}% - 2px)` }}
                >
                  <div className="w-6 h-6 rounded-full bg-white text-slate-800 text-[10px] font-bold flex items-center justify-center shadow-md">
                    ⇄
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={splitPos}
                  onChange={(e) => setSplitPos(Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                  aria-label="Adjust split compare ratio"
                />
                <div className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] font-mono px-2 py-1 rounded">
                  {ui.compressedSize} ({formatBytes(result.size)})
                </div>
                <div className="absolute top-3 right-3 bg-slate-900/80 text-white text-[10px] font-mono px-2 py-1 rounded">
                  {ui.originalSize} ({formatBytes(imageMeta.size)})
                </div>
              </div>
            ) : (
              /* Standard Preview */
              result && (
                <div className="p-4 flex items-center justify-center w-full max-h-[440px]">
                  <img
                    src={result.dataUrl}
                    alt="Compressed result"
                    className="max-h-[420px] max-w-full object-contain rounded shadow-md"
                  />
                </div>
              )
            )}

            {isProcessing && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
                <div className="text-white text-xs font-medium flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{ui.processing}</span>
                </div>
              </div>
            )}
          </div>

          {/* Download Action Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-500">
              {ui.outputFormat}: <span className="font-semibold text-slate-700 dark:text-slate-300">{format.replace('image/', '').toUpperCase()}</span>
            </div>
            <button
              onClick={handleDownload}
              disabled={!result || isProcessing}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>{ui.downloadBtn}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
