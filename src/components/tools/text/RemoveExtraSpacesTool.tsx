import React, { useState } from 'react';
import { Copy, Download, Trash2, Check, RefreshCw } from 'lucide-react';
import { cleanExtraSpaces } from '../../../lib/text/transformations';
import { useToast } from '../../common/Toast';

export const RemoveExtraSpacesTool: React.FC = () => {
  const { showToast } = useToast();
  const [input, setInput] = useState<string>(
    '  This   sample   text    contains     irregular spacing,  \n\n\n  redundant blank    lines,   \tand trailing tabs.  '
  );

  const [collapseSpaces, setCollapseSpaces] = useState<boolean>(true);
  const [trimLines, setTrimLines] = useState<boolean>(true);
  const [removeBlankLines, setRemoveBlankLines] = useState<boolean>(true);
  const [normalizeTabs, setNormalizeTabs] = useState<boolean>(true);

  const cleanedText = cleanExtraSpaces(input, {
    collapseSpaces,
    trimLines,
    removeBlankLines,
    normalizeTabs,
  });

  const charsRemoved = Math.max(0, input.length - cleanedText.length);

  const handleCopy = () => {
    if (!cleanedText) return;
    navigator.clipboard.writeText(cleanedText);
    showToast('Cleaned text copied to clipboard');
  };

  const handleDownload = () => {
    if (!cleanedText) return;
    const blob = new Blob([cleanedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cleaned-text.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Cleaned text file downloaded');
  };

  return (
    <div className="space-y-6">
      {/* Options Bar */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Whitespace Sanitization Rules
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={collapseSpaces}
              onChange={(e) => setCollapseSpaces(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
            />
            <span>Collapse Multi-Spaces</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={trimLines}
              onChange={(e) => setTrimLines(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
            />
            <span>Trim Line Margins</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={removeBlankLines}
              onChange={(e) => setRemoveBlankLines(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
            />
            <span>Remove Blank Lines</span>
          </label>

          <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={normalizeTabs}
              onChange={(e) => setNormalizeTabs(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700"
            />
            <span>Convert Tabs to Space</span>
          </label>
        </div>
      </div>

      {/* Two-Column Editor & Output */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Column */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold uppercase tracking-wider text-[11px]">Original Text</span>
            <span>{input.length} characters</span>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste raw unformatted text here..."
              rows={9}
              className="w-full p-4 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-hidden resize-none font-mono leading-relaxed"
            />
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setInput('')}
                className="text-xs text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
              >
                Clear input
              </button>
            </div>
          </div>
        </div>

        {/* Output Column */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold uppercase tracking-wider text-[11px] text-indigo-600 dark:text-indigo-400">
              Cleaned Output
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
              {charsRemoved} redundant chars eliminated
            </span>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/60 overflow-hidden flex flex-col justify-between">
            <textarea
              readOnly
              value={cleanedText}
              rows={9}
              className="w-full p-4 text-sm text-slate-900 dark:text-slate-100 bg-transparent focus:outline-hidden resize-none font-mono leading-relaxed"
            />
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">{cleanedText.length} chars</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  disabled={!cleanedText}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg cursor-pointer disabled:opacity-40"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
                <button
                  onClick={handleDownload}
                  disabled={!cleanedText}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer disabled:opacity-40"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .txt</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
