import React from 'react';
import { useLanguage } from '../../lib/i18n/LanguageContext';

export const DisclaimerPage: React.FC = () => {
  const { t } = useLanguage();
  const d = t.legal.disclaimer;

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-1">
            {d.tag}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {d.heading}
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            {t.legal.lastUpdated}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {d.s1Title}
            </h2>
            <p>{d.s1Body}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {d.s2Title}
            </h2>
            <p>{d.s2Body}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {d.s3Title}
            </h2>
            <p>{d.s3Body}</p>
          </section>
        </div>

      </div>
    </div>
  );
};
