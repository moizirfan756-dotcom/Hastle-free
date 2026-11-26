import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { loadImageFromFile, createBlobFromCanvas, ImageMeta } from '../../../lib/image/processing';
import { formatBytes } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';

export const JpgToPngTool: React.FC = () => {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageMeta, setImageMeta] = useState<ImageMeta | null>(null);
  const [pngBlob, setPngBlob] = useState<Blob | null>(null);
  const [pngDataUrl, setPngDataUrl] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.includes('jpeg') && !file.type.includes('jpg')) {
      showToast('Please select a JPG / JPEG image file', 'error');
      return;
    }

    try {
      setIsProcessing(true);
      const meta = await loadImageFromFile(file);
      setImageMeta(meta);

      // Render to canvas and extract lossless PNG blob
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load JPG'));
        img.src = meta.dataUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = meta.width;
      canvas.height = meta.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');

      ctx.drawImage(img, 0, 0);

      const blob = await createBlobFromCanvas(canvas, 'image/png');
      setPngBlob(blob);
      setPngDataUrl(URL.createObjectURL(blob));
      showToast('JPG converted to PNG successfully');
    } catch (err: any) {
      showToast(err.message || 'Conversion failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!pngDataUrl || !imageMeta) return;
    const a = document.createElement('a');
    a.href = pngDataUrl;
    const baseName = imageMeta.name.replace(/\.[^/.]+$/, '');
    a.download = `${baseName}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('PNG file downloaded');
  };

  const handleReset = () => {
    setImageMeta(null);
    setPngBlob(null);
    setPngDataUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Educational Notice Banner (Section 5 requirement) */}
      <div className="flex items-start gap-3 p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 text-xs text-indigo-900 dark:text-indigo-200">
        <AlertCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Quality Transparency:</span> Converting a lossy JPG into a lossless PNG provides universal compatibility and prevents any further compression losses upon subsequent edits. However, converting cannot artificially restore compression artifacts or fine details already lost when the JPG was originally encoded.
        </div>
      </div>

      {!imageMeta ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 rounded-xl p-8 sm:p-12 text-center cursor-pointer transition-colors bg-slate-50/50 dark:bg-slate-900/50"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center mb-4">
            <Upload className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Select a JPG or JPEG to convert to PNG
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Processed 100% locally in your browser · Zero server storage
          </p>
          <div className="mt-4">
            <span className="inline-block px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors">
              Browse JPG File
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Source Format (Input)</span>
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-slate-900 dark:text-white">JPEG / JPG</span>
                <span className="text-sm font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                  {formatBytes(imageMeta.size)}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-indigo-500 dark:text-indigo-400 block mb-1 font-medium">
                Output Format (Lossless)
              </span>
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-indigo-600 dark:text-indigo-400">PNG Format</span>
                <span className="text-sm font-mono text-indigo-600 dark:text-indigo-400 tabular-nums font-semibold">
                  {pngBlob ? formatBytes(pngBlob.size) : 'Converting...'}
                </span>
              </div>
            </div>
          </div>

          {/* Preview Canvas */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 flex items-center justify-center min-h-[300px] max-h-[460px] overflow-hidden">
            {pngDataUrl && (
              <img
                src={pngDataUrl}
                alt="Converted PNG preview"
                className="max-h-[420px] max-w-full object-contain rounded"
              />
            )}
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Convert Another Image</span>
            </button>

            <button
              onClick={handleDownload}
              disabled={!pngDataUrl || isProcessing}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Download PNG File</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
