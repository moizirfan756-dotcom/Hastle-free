import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, RefreshCw, Eraser, Undo, AlertCircle, Eye, ShieldAlert, Sparkles } from 'lucide-react';
import { loadImageFromFile, inpaintRegion, createBlobFromCanvas, ImageMeta } from '../../../lib/image/processing';
import { useToast } from '../../common/Toast';

export const WatermarkRemoverTool: React.FC = () => {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [imageMeta, setImageMeta] = useState<ImageMeta | null>(null);
  const [historyStack, setHistoryStack] = useState<ImageData[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [compareMode, setCompareMode] = useState<boolean>(false);

  // Region selection state (box mode)
  const [selectionBox, setSelectionBox] = useState<{ x: number; y: number; width: number; height: number }>({
    x: 20,
    y: 20,
    width: 60,
    height: 30,
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number; boxX: number; boxY: number }>({ x: 0, y: 0, boxX: 0, boxY: 0 });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const meta = await loadImageFromFile(file);
      setImageMeta(meta);

      // Render to canvas
      setTimeout(() => {
        initCanvas(meta);
      }, 50);

      showToast('Image loaded. Position the box over the watermark to remove.');
    } catch (err: any) {
      showToast(err.message || 'Failed to open image', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const initCanvas = (meta: ImageMeta) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = meta.width;
    canvas.height = meta.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0);
      const initialData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setHistoryStack([initialData]);
    };
    img.src = meta.dataUrl;
  };

  const handleApplyInpainting = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageMeta) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    try {
      setIsProcessing(true);
      // Save current state to history
      const currentState = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // Compute pixel coordinates
      const pixelX = (selectionBox.x / 100) * canvas.width;
      const pixelY = (selectionBox.y / 100) * canvas.height;
      const pixelW = (selectionBox.width / 100) * canvas.width;
      const pixelH = (selectionBox.height / 100) * canvas.height;

      // Execute boundary-aware inpainting
      inpaintRegion(canvas, {
        x: pixelX,
        y: pixelY,
        width: pixelW,
        height: pixelH,
      });

      // Push previous state onto history
      setHistoryStack((prev) => [...prev, currentState]);
      showToast('Inpainting applied to selected region');
    } catch (err: any) {
      showToast('Inpainting failed', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || historyStack.length <= 1) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const previousStack = [...historyStack];
    const lastState = previousStack.pop(); // discard current
    const stateToRestore = previousStack[previousStack.length - 1];

    if (stateToRestore) {
      ctx.putImageData(stateToRestore, 0, 0);
      setHistoryStack(previousStack);
      showToast('Action undone');
    }
  };

  const handleReset = () => {
    if (!imageMeta) return;
    initCanvas(imageMeta);
    showToast('Image reset to original');
  };

  const handleDownload = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageMeta) return;

    try {
      const blob = await createBlobFromCanvas(canvas, 'image/png');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const baseName = imageMeta.name.replace(/\.[^/.]+$/, '');
      a.download = `${baseName}-retouched.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Retouched image downloaded');
    } catch (err) {
      showToast('Download error', 'error');
    }
  };

  // Dragging selection box
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX,
      y: e.clientY,
      boxX: selectionBox.x,
      boxY: selectionBox.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const deltaX = ((e.clientX - dragStart.x) / rect.width) * 100;
    const deltaY = ((e.clientY - dragStart.y) / rect.height) * 100;

    const newX = Math.max(0, Math.min(100 - selectionBox.width, dragStart.boxX + deltaX));
    const newY = Math.max(0, Math.min(100 - selectionBox.height, dragStart.boxY + deltaY));

    setSelectionBox((prev) => ({ ...prev, x: newX, y: newY }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="space-y-6">
      {/* Legal & Transparent Capability Disclosures (Section 5 requirements) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Capability disclosure */}
        <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">Technique & Limitation Disclosure:</span> This tool uses client-side boundary-aware inpainting and multi-pass Laplace diffusion. It samples surrounding background pixels to blend away unwanted stamps. It delivers clean results on skies, water, gradients, and uniform textures. Complex marks overlapping detailed faces or intricate patterns may leave subtle soft blending. We never promise undetectable removal.
          </div>
        </div>

        {/* Copyright notice */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-slate-900 dark:text-white">Copyright & Authorized Use Notice:</span> Please ensure you own or possess legal authorization to edit and modify the uploaded image. Do not use this tool to remove copyright notices, licensing watermarks, or trade marks without permission.
          </div>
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
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mx-auto flex items-center justify-center mb-4">
            <Eraser className="w-6 h-6" />
          </div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            Upload an image to retouch
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Local browser inpainting · No server uploads · Full privacy
          </p>
          <div className="mt-4">
            <span className="inline-block px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors">
              Select Authorized Photo
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handleApplyInpainting}
                disabled={isProcessing}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Erase Selected Region</span>
              </button>

              <button
                onClick={handleUndo}
                disabled={historyStack.length <= 1}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <Undo className="w-3.5 h-3.5" />
                <span>Undo</span>
              </button>

              <button
                onClick={handleReset}
                className="px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                Reset to Original
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCompareMode(!compareMode)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  compareMode
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{compareMode ? 'Viewing Original' : 'Hold to Compare'}</span>
              </button>

              <button
                onClick={() => {
                  setImageMeta(null);
                  setHistoryStack([]);
                }}
                className="px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Change Photo
              </button>
            </div>
          </div>

          {/* Interactive Canvas Workspace */}
          <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 flex items-center justify-center min-h-[380px] max-h-[550px] overflow-hidden">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              className="relative inline-block max-w-full max-h-[500px]"
            >
              {/* Working HTML5 Inpainting Canvas */}
              <canvas
                ref={canvasRef}
                className={`max-h-[480px] max-w-full object-contain rounded shadow-lg ${
                  compareMode ? 'hidden' : 'block'
                }`}
              />

              {/* Compare Original View */}
              {compareMode && (
                <img
                  src={imageMeta.dataUrl}
                  alt="Original image"
                  className="max-h-[480px] max-w-full object-contain rounded shadow-lg"
                />
              )}

              {/* Interactive Removal Target Box */}
              {!compareMode && (
                <div
                  onMouseDown={handleMouseDown}
                  style={{
                    left: `${selectionBox.x}%`,
                    top: `${selectionBox.y}%`,
                    width: `${selectionBox.width}%`,
                    height: `${selectionBox.height}%`,
                  }}
                  className="absolute border-2 border-dashed border-rose-500 bg-rose-500/20 cursor-move rounded-xs"
                >
                  <div className="absolute top-1 left-1 bg-rose-600 text-white text-[9px] font-mono px-1 rounded">
                    Watermark Mask
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Size adjustment sliders for the mask */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
                <span>Selection Box Width</span>
                <span className="font-mono tabular-nums">{selectionBox.width}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="80"
                value={selectionBox.width}
                onChange={(e) => setSelectionBox((prev) => ({ ...prev, width: Number(e.target.value) }))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
                <span>Selection Box Height</span>
                <span className="font-mono tabular-nums">{selectionBox.height}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                value={selectionBox.height}
                onChange={(e) => setSelectionBox((prev) => ({ ...prev, height: Number(e.target.value) }))}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
            </div>
          </div>

          {/* Download Action Strip */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-500">
              Changes saved locally in canvas buffer ({historyStack.length} revisions)
            </div>
            <button
              onClick={handleDownload}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Retouched Image</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
