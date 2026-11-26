import React, { useState } from 'react';
import { Info, Copy } from 'lucide-react';
import {
  calculatePercentageOf,
  calculateWhatPercentageIs,
  calculatePercentageChange,
} from '../../../lib/calculators/math';
import { useToast } from '../../common/Toast';
import { useLanguage } from '../../../lib/i18n/LanguageContext';

type PercentageMode = 'of' | 'is_what' | 'change';

export const PercentageCalculatorTool: React.FC = () => {
  const { showToast } = useToast();
  const { t } = useLanguage();
  const ui = t.toolUI.percentageCalculator;
  const [mode, setMode] = useState<PercentageMode>('of');

  // Mode 1: What is X% of Y?
  const [val1, setVal1] = useState<number>(15);
  const [val2, setVal2] = useState<number>(80);

  // Mode 2: X is what % of Y?
  const [partVal, setPartVal] = useState<number>(25);
  const [wholeVal, setWholeVal] = useState<number>(200);

  // Mode 3: Percentage change from X to Y
  const [fromVal, setFromVal] = useState<number>(50);
  const [toVal, setToVal] = useState<number>(75);

  const res1 = calculatePercentageOf(val1, val2);
  const res2 = calculateWhatPercentageIs(partVal, wholeVal);
  const res3 = calculatePercentageChange(fromVal, toVal);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast(ui.toastCopied);
  };

  return (
    <div className="space-y-6">
      {/* Mode Selector Tabs */}
      <div className="flex flex-wrap p-1 bg-slate-100 dark:bg-slate-800 rounded-xl gap-1">
        <button
          onClick={() => setMode('of')}
          className={`flex-1 min-w-[140px] py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            mode === 'of'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {ui.modeOf}
        </button>
        <button
          onClick={() => setMode('is_what')}
          className={`flex-1 min-w-[140px] py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            mode === 'is_what'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {ui.modeIsWhat}
        </button>
        <button
          onClick={() => setMode('change')}
          className={`flex-1 min-w-[140px] py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            mode === 'change'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          {ui.modeChange}
        </button>
      </div>

      {/* Mode 1: What is X% of Y? */}
      {mode === 'of' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {ui.pctLabel}
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={val1}
                  onChange={(e) => setVal1(Number(e.target.value))}
                  className="w-full pl-3 pr-8 py-2.5 text-base bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
                />
                <span className="absolute right-3 top-3 text-sm text-slate-400 font-mono">%</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {ui.totalLabel}
              </label>
              <input
                type="number"
                value={val2}
                onChange={(e) => setVal2(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-base bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Result Card */}
          <div className="p-6 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">
                {ui.resultLabel}:
              </span>
              <div className="text-3xl sm:text-4xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums mt-1">
                {res1.value.toLocaleString()}
              </div>
              <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 font-mono mt-1">
                {val1}% · {val2} = {res1.value}
              </p>
            </div>

            <button
              onClick={() => handleCopy(res1.value.toString())}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer self-start sm:self-center"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{ui.copyResult}</span>
            </button>
          </div>

          {/* Step-by-step breakdown */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-indigo-500" />
              {ui.formulaLabel}
            </h4>
            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono">
              {res1.steps.map((step, idx) => (
                <div key={idx}>{step}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: X is what % of Y? */}
      {mode === 'is_what' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {ui.partLabel}
              </label>
              <input
                type="number"
                value={partVal}
                onChange={(e) => setPartVal(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-base bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {ui.wholeLabel}
              </label>
              <input
                type="number"
                value={wholeVal}
                onChange={(e) => setWholeVal(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-base bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Result Card */}
          <div className="p-6 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">
                {ui.resultLabel}:
              </span>
              <div className="text-3xl sm:text-4xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums mt-1">
                {res2.percentage}%
              </div>
              <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 font-mono mt-1">
                {partVal} / {wholeVal} = {res2.percentage}%
              </p>
            </div>

            <button
              onClick={() => handleCopy(`${res2.percentage}%`)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer self-start sm:self-center"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{ui.copyResult}</span>
            </button>
          </div>

          {/* Step-by-step breakdown */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-indigo-500" />
              {ui.formulaLabel}
            </h4>
            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono">
              {res2.steps.map((step, idx) => (
                <div key={idx}>{step}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Percentage Change */}
      {mode === 'change' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {ui.fromLabel}
              </label>
              <input
                type="number"
                value={fromVal}
                onChange={(e) => setFromVal(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-base bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {ui.toLabel}
              </label>
              <input
                type="number"
                value={toVal}
                onChange={(e) => setToVal(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-base bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Result Card */}
          <div
            className={`p-6 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              res3.type === 'increase'
                ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60'
                : res3.type === 'decrease'
                ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div>
              <span className="text-xs font-medium block text-slate-600 dark:text-slate-400">
                {ui.resultLabel}:
              </span>
              <div
                className={`text-3xl sm:text-4xl font-bold font-mono tabular-nums mt-1 ${
                  res3.type === 'increase'
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : res3.type === 'decrease'
                    ? 'text-rose-700 dark:text-rose-300'
                    : 'text-slate-800 dark:text-slate-200'
                }`}
              >
                {res3.type === 'increase' ? `+${res3.changePercentage}%` : res3.type === 'decrease' ? `-${res3.changePercentage}%` : '0%'}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-mono mt-1">
                {res3.type === 'increase' ? ui.increaseLabel : res3.type === 'decrease' ? ui.decreaseLabel : ui.noChangeLabel} ({res3.absoluteDifference})
              </p>
            </div>

            <button
              onClick={() => handleCopy(`${res3.changePercentage}%`)}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer self-start sm:self-center"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{ui.copyResult}</span>
            </button>
          </div>

          {/* Step-by-step breakdown */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-indigo-500" />
              {ui.formulaLabel}
            </h4>
            <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono">
              {res3.steps.map((step, idx) => (
                <div key={idx}>{step}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
