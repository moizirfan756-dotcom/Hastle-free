import React, { useState } from 'react';
import { Copy, RefreshCw, Type, Check } from 'lucide-react';
import {
  toUpperCase,
  toLowerCase,
  toTitleCase,
  toSentenceCase,
  toCapitalizedCase,
  toCamelCase,
  toPascalCase,
  toSnakeCase,
  toKebabCase,
  toInverseCase,
} from '../../../lib/text/transformations';
import { useToast } from '../../common/Toast';

export const CaseConverterTool: React.FC = () => {
  const { showToast } = useToast();
  const [text, setText] = useState<string>('Standardize and transform typographic letter casing in seconds.');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const conversions = [
    { id: 'upper', name: 'UPPERCASE', fn: toUpperCase },
    { id: 'lower', name: 'lowercase', fn: toLowerCase },
    { id: 'title', name: 'Title Case', fn: toTitleCase },
    { id: 'sentence', name: 'Sentence case', fn: toSentenceCase },
    { id: 'capitalized', name: 'Capitalized Case', fn: toCapitalizedCase },
    { id: 'camel', name: 'camelCase', fn: toCamelCase },
    { id: 'snake', name: 'snake_case', fn: toSnakeCase },
    { id: 'kebab', name: 'kebab-case', fn: toKebabCase },
    { id: 'pascal', name: 'PascalCase', fn: toPascalCase },
    { id: 'inverse', name: 'InVeRsE cAsE', fn: toInverseCase },
  ];

  const handleApplyTransform = (fn: (str: string) => string) => {
    if (!text) return;
    setText(fn(text));
    showToast('Case applied to editor');
  };

  const handleCopySpecific = (resultText: string, id: string) => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText);
    setCopiedId(id);
    showToast('Copied to clipboard');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Quick Action Buttons Strip */}
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          1-Click Convert in Editor
        </div>
        <div className="flex flex-wrap gap-1.5">
          {conversions.map((conv) => (
            <button
              key={conv.id}
              onClick={() => handleApplyTransform(conv.fn)}
              className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg transition-colors cursor-pointer"
            >
              {conv.name}
            </button>
          ))}
        </div>
      </div>

      {/* Editor Box */}
      <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here to convert..."
          rows={5}
          className="w-full p-4 sm:p-5 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-hidden resize-y leading-relaxed"
        />

        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500">
          <span>{text.length} characters · {text.trim() ? text.trim().split(/\s+/).length : 0} words</span>
          <button
            onClick={() => setText('')}
            className="text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
          >
            Clear Editor
          </button>
        </div>
      </div>

      {/* All Variations Preview Grid with 1-click Copy */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Instant Case Variations Preview
          </h3>
          <span className="text-[11px] text-slate-400">Click any card to copy result</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {conversions.map((conv) => {
            const transformed = text ? conv.fn(text) : '';
            const isCopied = copiedId === conv.id;

            return (
              <div
                key={conv.id}
                onClick={() => handleCopySpecific(transformed, conv.id)}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-500 dark:text-slate-400 text-[11px] uppercase tracking-wider">
                    {conv.name}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopySpecific(transformed, conv.id);
                    }}
                    className="text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors p-1"
                    aria-label={`Copy ${conv.name}`}
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="text-xs sm:text-sm text-slate-900 dark:text-slate-200 line-clamp-2 font-mono">
                  {transformed || <span className="text-slate-400 italic">Enter text above...</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
