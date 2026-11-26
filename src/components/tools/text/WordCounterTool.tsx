import React, { useState } from 'react';
import { Copy, Trash2, Clock, Volume2, BookOpen } from 'lucide-react';
import { analyzeText } from '../../../lib/text/transformations';
import { calculateReadingTime, calculateSpeakingTime } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';
import { useLanguage } from '../../../lib/i18n/LanguageContext';

const SAMPLE_TEXT = `Online utilities should be instant, private, and effortless to use. Hastle Free provides high-performance client-side tools that run entirely in your web browser. 

By executing all processing locally using modern Web APIs and HTML5 Canvas, your private documents, sensitive client photographs, and creative writings never leave your computer or touch an external server. This delivers lightning-fast turnaround times, eliminates expensive server operations, and guarantees absolute digital privacy for every user worldwide.`;

export const WordCounterTool: React.FC = () => {
  const { showToast } = useToast();
  const { t } = useLanguage();
  const ui = t.toolUI.wordCounter;
  const [text, setText] = useState<string>('');

  const metrics = analyzeText(text);
  const readingTime = calculateReadingTime(metrics.words);
  const speakingTime = calculateSpeakingTime(metrics.words);

  const handleCopy = () => {
    if (!text.trim()) return;
    navigator.clipboard.writeText(text);
    showToast(ui.toastCopied);
  };

  const handleClear = () => {
    setText('');
    showToast(ui.toastCleared);
  };

  const handleLoadSample = () => {
    setText(SAMPLE_TEXT);
    showToast(ui.toastSampleLoaded);
  };

  return (
    <div className="space-y-6">
      {/* Primary Metrics Counter Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60">
          <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">{ui.words}</span>
          <span className="text-2xl sm:text-3xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums">
            {metrics.words.toLocaleString()}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">{ui.charsWithSpaces}</span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {metrics.charactersWithSpaces.toLocaleString()}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">{ui.charsWithoutSpaces}</span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {metrics.charactersWithoutSpaces.toLocaleString()}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-400 block">{ui.sentencesParagraphs}</span>
          <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {metrics.sentences} / {metrics.paragraphs}
          </span>
        </div>
      </div>

      {/* Editor Textarea with Action Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{ui.instruction}</span>
          <button
            onClick={handleLoadSample}
            className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            {ui.insertSample}
          </button>
        </div>

        <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={ui.placeholder}
            rows={10}
            className="w-full p-4 sm:p-5 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-hidden resize-y leading-relaxed font-sans"
          />

          <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                {readingTime.text}
              </span>
              <span className="hidden sm:flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-emerald-500" />
                {speakingTime.text}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                disabled={!text.trim()}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 cursor-pointer disabled:opacity-40"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{ui.copyText}</span>
              </button>
              <button
                onClick={handleClear}
                disabled={!text}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-600 dark:text-rose-400 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{ui.clear}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Keyword Frequency Density Breakdown */}
      {metrics.keywordDensity.length > 0 && (
        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
            {ui.topKeywords}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {metrics.keywordDensity.map((item) => (
              <div
                key={item.word}
                className="p-2.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
              >
                <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-2">
                  {item.word}
                </span>
                <span className="text-slate-400 font-mono tabular-nums shrink-0">
                  {item.count}× ({item.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
