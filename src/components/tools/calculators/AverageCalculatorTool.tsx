import React, { useState } from 'react';
import { BarChart2, Copy, RefreshCw, Info, Check } from 'lucide-react';
import { parseNumberList, calculateStatistics } from '../../../lib/calculators/math';
import { useToast } from '../../common/Toast';

export const AverageCalculatorTool: React.FC = () => {
  const { showToast } = useToast();
  const [input, setInput] = useState<string>('12, 18, 24, 24, 30, 42, 56');

  const numbers = parseNumberList(input);
  const stats = calculateStatistics(numbers);

  const handleCopy = () => {
    if (!stats) return;
    const text = `Mean: ${stats.mean}\nMedian: ${stats.median}\nSum: ${stats.sum}\nCount: ${stats.count}\nRange: ${stats.range}\nStd Dev: ${stats.standardDeviation}`;
    navigator.clipboard.writeText(text);
    showToast('Summary statistics copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Input Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <label className="font-semibold text-slate-700 dark:text-slate-300">
            Enter Numbers (separated by commas, spaces, or lines)
          </label>
          <span>{numbers.length} valid numbers recognized</span>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs focus-within:border-indigo-500">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. 15, 22.5, 40, 85, 92..."
            rows={4}
            className="w-full p-4 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-hidden resize-y font-mono leading-relaxed"
          />
          <div className="flex items-center justify-between px-4 py-2 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 text-xs">
            <span className="text-slate-500">Decimals & negatives supported</span>
            <button
              onClick={() => setInput('')}
              className="text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
            >
              Clear Numbers
            </button>
          </div>
        </div>
      </div>

      {!stats ? (
        <div className="p-8 text-center text-slate-400 rounded-xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <BarChart2 className="w-8 h-8 mx-auto mb-2 opacity-40" />
          <p className="text-sm font-medium">Please enter at least one number above</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Key Metrics: Mean and Median */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60">
              <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">
                Arithmetic Mean (Average)
              </span>
              <div className="text-3xl sm:text-4xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums mt-1">
                {stats.mean.toLocaleString()}
              </div>
              <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 font-mono mt-1">
                Sum ({stats.sum}) ÷ Count ({stats.count})
              </p>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
                Median (Middle Value)
              </span>
              <div className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
                {stats.median.toLocaleString()}
              </div>
              <p className="text-xs text-slate-500 font-mono mt-1">
                Resilient against extreme outlier numbers
              </p>
            </div>
          </div>

          {/* Granular Statistical Measures Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-0.5">Sum</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {stats.sum.toLocaleString()}
              </span>
            </div>

            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-0.5">Count</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {stats.count}
              </span>
            </div>

            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-0.5">Range (Max - Min)</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {stats.range} ({stats.min} to {stats.max})
              </span>
            </div>

            <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-0.5">Sample Std Deviation</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {stats.standardDeviation.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Mode & Sorted Numbers */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <div>
              <span className="text-slate-500 font-medium">Mode (Most Frequent):</span>{' '}
              <span className="font-semibold text-slate-900 dark:text-white font-mono">
                {stats.modes.length > 0 ? stats.modes.join(', ') : 'None (all appear with equal frequency)'}
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer self-start sm:self-center"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy All Stats</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
