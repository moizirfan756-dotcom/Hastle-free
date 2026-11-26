import React from 'react';
import { Home, ArrowRight, Search } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { getLocalizedPopularTools } from '../../lib/i18n/toolTranslations';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate, onOpenSearch }) => {
  const { language, t } = useLanguage();
  const popularTools = getLocalizedPopularTools(language).slice(0, 3);

  return (
    <div className="w-full min-h-[75vh] flex items-center justify-center bg-slate-50/40 dark:bg-slate-950 px-4 py-16">
      <div className="max-w-xl w-full text-center">
        
        <div className="text-6xl sm:text-7xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono tracking-tight">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-4">
          {t.notFoundPage.heading}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
          {t.notFoundPage.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>{t.notFoundPage.returnHome}</span>
          </button>

          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <Search className="w-4 h-4 text-slate-400" />
            <span>{t.notFoundPage.searchTools}</span>
          </button>
        </div>

        {/* Popular Quick Links */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-left">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">
            {t.notFoundPage.jumpHeading}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {popularTools.map((tItem) => (
              <button
                key={tItem.id}
                onClick={() => onNavigate(tItem.route)}
                className="p-3 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-left text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center justify-between group cursor-pointer"
              >
                <span className="truncate">{tItem.name}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition-colors shrink-0 ml-1" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
