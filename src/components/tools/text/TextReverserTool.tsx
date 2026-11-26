import React, { useState } from 'react';
import { Copy, RefreshCw, ArrowLeftRight, Check } from 'lucide-react';
import {
  reverseCharacters,
  reverseWords,
  reverseLines,
  flipUpsideDown,
} from '../../../lib/text/transformations';
import { useToast } from '../../common/Toast';

type ReverseMode = 'chars' | 'words' | 'lines' | 'upsidedown';

export const TextReverserTool: React.FC = () => {
  const { showToast } = useToast();
  const [input, setInput] = useState<string>('Hello World! Explore the tools on Hastle Free.');
  const [mode, setMode] = useState<ReverseMode>('chars');

  let output = '';
  if (mode === 'chars') output = reverseCharacters(input);
  else if (mode === 'words') output = reverseWords(input);
  else if (mode === 'lines') output = reverseLines(input);
  else if (mode === 'upsidedown') output = flipUpsideDown(input);

  const isPalindrome = input.trim().length > 1 && input.toLowerCase().replace(/[^a-z0-9]/g, '') === reverseCharacters(input.toLowerCase().replace(/[^a-z0-9]/g, ''));

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    showToast('Reversed text copied to clipboard');
  };

  const handleReset = () => {
    setInput('');
    showToast('Editor reset');
  };

  return (
    <div className="space-y-6">
      {/* Mode Selector */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">
            Reversal Mode:
          </span>
          {[
            { id: 'chars', label: 'Reverse Characters' },
            { id: 'words', label: 'Reverse Words' },
            { id: 'lines', label: 'Reverse Line Order' },
            { id: 'upsidedown', label: 'Flip Upside Down' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id as ReverseMode)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                mode === m.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {isPalindrome && (
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-md border border-emerald-200 dark:border-emerald-800">
            ✓ Palindrome Detected
          </span>
        )}
      </div>

      {/* Two-Column Workspace */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Textarea */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Input Text</span>
            <span>{input.length} chars</span>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter text to reverse..."
              rows={8}
              className="w-full p-4 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-hidden resize-none leading-relaxed"
            />
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={handleReset}
                className="text-xs text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
              >
                Clear input
              </button>
            </div>
          </div>
        </div>

        {/* Output Textarea */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-indigo-600 dark:text-indigo-400">
              Reversed Output
            </span>
            <span>{output.length} chars</span>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/60 overflow-hidden flex flex-col justify-between">
            <textarea
              readOnly
              value={output}
              rows={8}
              className="w-full p-4 text-sm text-slate-900 dark:text-slate-100 bg-transparent focus:outline-hidden resize-none font-mono leading-relaxed"
            />
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">Ready to use</span>
              <button
                onClick={handleCopy}
                disabled={!output}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer disabled:opacity-40"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Reversed Text</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
