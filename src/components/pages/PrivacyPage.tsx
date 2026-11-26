import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';

export const PrivacyPage: React.FC = () => {
  const { t } = useLanguage();
  const p = t.legal.privacy;

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="mb-10">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-1">
            {p.tag}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {p.heading}
          </h1>
          <p className="text-xs text-slate-500 mt-2">
            {p.updatedLine}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="p-4 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 flex items-start gap-3 text-xs text-emerald-900 dark:text-emerald-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">{p.guaranteeLabel}</span> {p.guaranteeText}
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {p.s1Title}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-600 dark:text-slate-400">
              {p.s1Items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {p.s2Title}
            </h2>
            <p>{p.s2Body}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {p.s3Title}
            </h2>
            <p>{p.s3Body}</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {p.s4Title}
            </h2>
            <p>{p.s4Body}</p>
          </section>
        </div>

      </div>
    </div>
  );
};
