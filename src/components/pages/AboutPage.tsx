import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const pillarBadges = [
    'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
    'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
    'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-12">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-1">
            {t.aboutPage.tag}
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.aboutPage.heading}
          </h1>
          <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
            {t.aboutPage.subtitle}
          </p>
        </div>

        {/* Content Prose */}
        <div className="space-y-10 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              {t.aboutPage.problemTitle}
            </h2>
            <p>{t.aboutPage.problemP1}</p>
            <p className="mt-3">
              {t.aboutPage.problemP2Prefix}{' '}
              <strong className="text-slate-900 dark:text-white">
                {t.aboutPage.problemP2Highlight}
              </strong>
            </p>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {t.aboutPage.pillarsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.aboutPage.pillars.map((pillar, i) => (
                <div key={i}>
                  <div className={`w-8 h-8 rounded-lg ${pillarBadges[i]} flex items-center justify-center font-bold text-sm mb-3`}>
                    0{i + 1}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              {t.aboutPage.audienceTitle}
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {t.aboutPage.audiences.map((aud, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>
                    <strong className="text-slate-900 dark:text-white">{aud.role}</strong>{' '}
                    {aud.description}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <div className="pt-4 flex items-center justify-between">
            <button
              onClick={() => onNavigate('/tools')}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              <span>{t.aboutPage.exploreCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('/contact')}
              className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              {t.aboutPage.feedbackCta}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
