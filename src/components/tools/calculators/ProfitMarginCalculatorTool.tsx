import React, { useState } from 'react';
import { TrendingUp, DollarSign, ArrowRight, Info, Copy } from 'lucide-react';
import {
  calculateProfitMarginFromRevenue,
  calculateSellingPriceFromMargin,
} from '../../../lib/calculators/math';
import { formatCurrency } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';

export const ProfitMarginCalculatorTool: React.FC = () => {
  const { showToast } = useToast();

  const [mode, setMode] = useState<'standard' | 'target'>('standard');
  const [cost, setCost] = useState<number>(45);
  const [revenue, setRevenue] = useState<number>(90);
  const [desiredMargin, setDesiredMargin] = useState<number>(50);
  const [currency, setCurrency] = useState<string>('$');

  const standardRes = calculateProfitMarginFromRevenue(cost, revenue);
  const targetRes = calculateSellingPriceFromMargin(cost, desiredMargin);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Metric copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl gap-1">
        <button
          onClick={() => setMode('standard')}
          className={`flex-1 py-2 px-4 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            mode === 'standard'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Calculate Margin from Cost & Selling Price
        </button>
        <button
          onClick={() => setMode('target')}
          className={`flex-1 py-2 px-4 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            mode === 'target'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Find Selling Price from Desired Margin %
        </button>
      </div>

      {mode === 'standard' ? (
        <div className="space-y-6">
          {/* Inputs Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Cost of Goods / Service (Cost)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-sm text-slate-400 font-mono">
                  {currency}
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={cost}
                  onChange={(e) => setCost(Number(e.target.value))}
                  className="w-full pl-8 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Selling Price (Revenue)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-sm text-slate-400 font-mono">
                  {currency}
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  className="w-full pl-8 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex flex-col justify-between">
              <div>
                <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">
                  Profit Margin (%)
                </span>
                <div className="text-3xl sm:text-4xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums mt-1">
                  {standardRes.marginPercent}%
                </div>
                <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 font-mono mt-1">
                  Profit as % of Revenue
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
                  Gross Profit ($)
                </span>
                <div
                  className={`text-3xl sm:text-4xl font-bold font-mono tabular-nums mt-1 ${
                    standardRes.isProfit ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {formatCurrency(standardRes.grossProfit, currency)}
                </div>
                <p className="text-xs text-slate-500 font-mono mt-1">
                  Revenue - Cost
                </p>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
                  Markup Percentage (%)
                </span>
                <div className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
                  {standardRes.markupPercent}%
                </div>
                <p className="text-xs text-slate-500 font-mono mt-1">
                  Profit as % of Cost
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Target Margin Mode Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Item Cost
              </label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-sm text-slate-400 font-mono">
                  {currency}
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={cost}
                  onChange={(e) => setCost(Number(e.target.value))}
                  className="w-full pl-8 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Target Desired Margin (%)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  max="99.9"
                  step="0.5"
                  value={desiredMargin}
                  onChange={(e) => setDesiredMargin(Number(e.target.value))}
                  className="w-full pl-3 pr-8 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
                />
                <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-mono">%</span>
              </div>
            </div>
          </div>

          {targetRes.isValid ? (
            <div className="p-6 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">
                  Required Target Selling Price:
                </span>
                <div className="text-3xl sm:text-4xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums mt-1">
                  {formatCurrency(targetRes.targetPrice, currency)}
                </div>
                <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 font-mono mt-1">
                  Delivers {formatCurrency(targetRes.grossProfit, currency)} gross profit ({targetRes.markupPercent}% markup on cost)
                </p>
              </div>

              <button
                onClick={() => handleCopy(`${formatCurrency(targetRes.targetPrice, currency)}`)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer self-start sm:self-center"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Target Price</span>
              </button>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-800 dark:text-rose-200">
              {targetRes.errorMessage}
            </div>
          )}
        </div>
      )}

      {/* Educational Distinction Guide: Margin vs Markup */}
      <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-indigo-500" />
          The Critical Difference Between Profit Margin & Markup
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-300">
          <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">Profit Margin:</span>
            <p>
              Formula: <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">(Profit ÷ Revenue) × 100</code>
            </p>
            <p className="text-slate-500">
              Measures how much of every dollar of sales you keep as profit. Margin can never exceed 100%.
            </p>
          </div>

          <div className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white block">Markup:</span>
            <p>
              Formula: <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded font-mono">(Profit ÷ Cost) × 100</code>
            </p>
            <p className="text-slate-500">
              Measures the percentage added on top of your acquisition cost. Markup frequently exceeds 100%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
