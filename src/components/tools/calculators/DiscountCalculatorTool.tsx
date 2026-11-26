import React, { useState } from 'react';
import { Tag, Copy, Check, Percent } from 'lucide-react';
import { calculateDiscount } from '../../../lib/calculators/math';
import { formatCurrency } from '../../../lib/utils/formatters';
import { useToast } from '../../common/Toast';

export const DiscountCalculatorTool: React.FC = () => {
  const { showToast } = useToast();

  const [price, setPrice] = useState<number>(120);
  const [discountPercent, setDiscountPercent] = useState<number>(25);
  const [secondaryDiscount, setSecondaryDiscount] = useState<number>(10);
  const [taxPercent, setTaxPercent] = useState<number>(8.5);
  const [currency, setCurrency] = useState<string>('$');

  const res = calculateDiscount(price, discountPercent, secondaryDiscount, taxPercent);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${formatCurrency(res.finalPrice, currency)}`);
    showToast('Final price copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Inputs Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        
        {/* Original Price */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Original Price
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-sm text-slate-400 font-mono">
              {currency}
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full pl-8 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Primary Discount % */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Discount (%)
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              max="100"
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Number(e.target.value))}
              className="w-full pl-3 pr-8 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
            />
            <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-mono">%</span>
          </div>
        </div>

        {/* Secondary Stacked Coupon % */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            Extra Coupon (% off)
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              max="100"
              value={secondaryDiscount}
              onChange={(e) => setSecondaryDiscount(Number(e.target.value))}
              className="w-full pl-3 pr-8 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
            />
            <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-mono">%</span>
          </div>
        </div>

        {/* Sales Tax % & Currency */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Tax (%)
            </label>
            <div className="flex items-center gap-1">
              {['$', '€', '£', '¥', '₹'].map((curr) => (
                <button
                  key={curr}
                  onClick={() => setCurrency(curr)}
                  className={`px-1.5 py-0.5 text-[11px] font-mono rounded ${
                    currency === curr ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-700'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="0.1"
              value={taxPercent}
              onChange={(e) => setTaxPercent(Number(e.target.value))}
              className="w-full pl-3 pr-8 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono tabular-nums focus:outline-hidden focus:border-indigo-500"
            />
            <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-mono">%</span>
          </div>
        </div>

      </div>

      {/* Main Breakdown & Final Total */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Big Final Price Card */}
        <div className="p-6 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex flex-col justify-between">
          <div>
            <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">
              Final Total You Pay:
            </span>
            <div className="text-3xl sm:text-4xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums mt-1">
              {formatCurrency(res.finalPrice, currency)}
            </div>
            <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-2">
              You save {formatCurrency(res.totalSaved, currency)} ({res.effectiveDiscountPercentage}% off list)
            </p>
          </div>

          <div className="mt-6">
            <button
              onClick={handleCopy}
              className="w-full flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Price</span>
            </button>
          </div>
        </div>

        {/* Detailed Financial Ledger */}
        <div className="md:col-span-2 p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Discount Breakdown Ledger
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            <div className="py-2 flex items-center justify-between">
              <span className="text-slate-600 dark:text-slate-400">Original List Price</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-white font-medium">
                {formatCurrency(res.originalPrice, currency)}
              </span>
            </div>

            <div className="py-2 flex items-center justify-between text-emerald-600 dark:text-emerald-400">
              <span>Primary Discount ({discountPercent}%)</span>
              <span className="font-mono tabular-nums font-medium">
                -{formatCurrency(res.discountAmount, currency)}
              </span>
            </div>

            {secondaryDiscount > 0 && (
              <div className="py-2 flex items-center justify-between text-emerald-600 dark:text-emerald-400">
                <span>Extra Stacked Coupon ({secondaryDiscount}%)</span>
                <span className="font-mono tabular-nums font-medium">
                  -{formatCurrency(res.secondDiscountAmount, currency)}
                </span>
              </div>
            )}

            <div className="py-2 flex items-center justify-between">
              <span className="text-slate-600 dark:text-slate-400">Subtotal Before Tax</span>
              <span className="font-mono tabular-nums text-slate-900 dark:text-white font-semibold">
                {formatCurrency(res.subtotal, currency)}
              </span>
            </div>

            {taxPercent > 0 && (
              <div className="py-2 flex items-center justify-between text-slate-600 dark:text-slate-400">
                <span>Estimated Sales Tax ({taxPercent}%)</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-white">
                  +{formatCurrency(res.taxAmount, currency)}
                </span>
              </div>
            )}

            <div className="pt-3 flex items-center justify-between text-base font-bold text-slate-900 dark:text-white">
              <span>Final Total Price</span>
              <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
                {formatCurrency(res.finalPrice, currency)}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
