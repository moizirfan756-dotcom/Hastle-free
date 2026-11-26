import React, { useState } from 'react';
import { Calendar, Clock, Cake, AlertCircle, Copy, Heart } from 'lucide-react';
import { calculateAge } from '../../../lib/calculators/math';
import { useToast } from '../../common/Toast';

export const AgeCalculatorTool: React.FC = () => {
  const { showToast } = useToast();

  const todayStr = new Date().toISOString().split('T')[0];
  const [birthDate, setBirthDate] = useState<string>('1998-05-15');
  const [referenceDate, setReferenceDate] = useState<string>(todayStr);

  const res = calculateAge(birthDate, referenceDate);

  const handleCopy = () => {
    if (!res.isValid) return;
    const summary = `${res.years} years, ${res.months} months, ${res.days} days old (${res.totalDays.toLocaleString()} total days lived)`;
    navigator.clipboard.writeText(summary);
    showToast('Age summary copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Date Selectors Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Cake className="w-3.5 h-3.5 text-indigo-500" />
            Date of Birth
          </label>
          <input
            type="date"
            value={birthDate}
            max={referenceDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono focus:outline-hidden focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-500" />
            Age at the Date of
          </label>
          <input
            type="date"
            value={referenceDate}
            onChange={(e) => setReferenceDate(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg font-mono focus:outline-hidden focus:border-indigo-500"
          />
        </div>
      </div>

      {!res.isValid ? (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 flex items-center gap-3 text-xs text-rose-800 dark:text-rose-200">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{res.errorMessage}</span>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Primary Age Card */}
          <div className="p-6 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-indigo-700 dark:text-indigo-300 font-medium block">
                Exact Chronological Age:
              </span>
              <div className="text-2xl sm:text-4xl font-bold text-indigo-950 dark:text-indigo-100 font-mono tabular-nums mt-1">
                {res.years} <span className="text-sm sm:text-base font-normal font-sans text-indigo-700 dark:text-indigo-300">years</span> {res.months} <span className="text-sm sm:text-base font-normal font-sans text-indigo-700 dark:text-indigo-300">months</span> {res.days} <span className="text-sm sm:text-base font-normal font-sans text-indigo-700 dark:text-indigo-300">days</span>
              </div>
              <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 mt-1">
                Born on a <span className="font-semibold">{res.dayOfWeekBorn}</span>
              </p>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer self-start sm:self-center"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Summary</span>
            </button>
          </div>

          {/* Granular Lifespan Breakdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-1">Total Days Lived</span>
              <span className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {res.totalDays.toLocaleString()}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-1">Total Hours Lived</span>
              <span className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {res.totalHours.toLocaleString()}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-1">Total Minutes</span>
              <span className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {res.totalMinutes.toLocaleString()}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-1">Next Birthday In</span>
              <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
                {res.daysUntilNextBirthday} days
              </span>
            </div>
          </div>

          {/* Next Birthday Notice */}
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-400">
              Next Birthday Date: <strong className="text-slate-900 dark:text-white font-medium">{res.nextBirthdayDateString}</strong>
            </span>
            <span className="text-indigo-600 dark:text-indigo-400 font-semibold font-mono">
              Turning {res.years + 1}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
