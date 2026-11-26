import React, { useState } from 'react';
import { Copy, Trash2, Hash, AlertTriangle } from 'lucide-react';
import { getSocialMediaLimits } from '../../../lib/text/transformations';
import { useToast } from '../../common/Toast';

export const CharacterCounterTool: React.FC = () => {
  const { showToast } = useToast();
  const [text, setText] = useState<string>('');

  const totalChars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text ? text.split('\n').length : 0;

  const socialLimits = getSocialMediaLimits(totalChars);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    showToast('Text copied to clipboard');
  };

  const handleClear = () => {
    setText('');
    showToast('Text cleared');
  };

  return (
    <div className="space-y-6">
      {/* Primary Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60">
          <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">Total Characters</span>
          <span className="text-2xl sm:text-3xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums">
            {totalChars.toLocaleString()}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">Excluding Spaces</span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {charsNoSpaces.toLocaleString()}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">Word Count</span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {words.toLocaleString()}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">Total Lines</span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {lines.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Editor Box */}
      <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your message here to test social media limits..."
          rows={7}
          className="w-full p-4 sm:p-5 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-hidden resize-y leading-relaxed"
        />

        <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 font-mono">
            {totalChars} characters typed
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              disabled={!text}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer disabled:opacity-40"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </button>
            <button
              onClick={handleClear}
              disabled={!text}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-rose-50 cursor-pointer disabled:opacity-40"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      {/* Social Media Character Limits Tracker */}
      <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Platform Character Limits Tracker
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {socialLimits.map((platform) => {
            const isDanger = platform.isExceeded;
            const isWarning = !isDanger && platform.percentUsed >= 85;

            return (
              <div
                key={platform.platform}
                className={`p-3.5 rounded-lg border transition-colors ${
                  isDanger
                    ? 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60'
                    : isWarning
                    ? 'bg-amber-50/60 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/60'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-900 dark:text-white truncate">
                    {platform.name}
                  </span>
                  <span
                    className={`font-mono tabular-nums text-[11px] ${
                      isDanger
                        ? 'text-rose-600 dark:text-rose-400 font-bold'
                        : isWarning
                        ? 'text-amber-600 dark:text-amber-400 font-semibold'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {isDanger ? `${Math.abs(platform.remaining)} over` : `${platform.remaining} left`}
                  </span>
                </div>

                {/* Progress Meter Bar */}
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${Math.min(100, platform.percentUsed)}%` }}
                    className={`h-full rounded-full transition-all ${
                      isDanger
                        ? 'bg-rose-500'
                        : isWarning
                        ? 'bg-amber-500'
                        : 'bg-indigo-600 dark:bg-indigo-400'
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1 font-mono">
                  <span>{platform.currentCharacters}</span>
                  <span>{platform.maxCharacters} max</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
