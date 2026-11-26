import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, X } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { getLocalizedPopularTools, searchLocalizedTools } from '../../lib/i18n/toolTranslations';

interface SearchPageProps {
  initialQuery?: string;
  onNavigate: (path: string) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ initialQuery = '', onNavigate }) => {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const results = query.trim() ? searchLocalizedTools(query, language) : [];
  const popularTools = getLocalizedPopularTools(language).slice(0, 4);

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Search Input Bar */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            {t.searchPage.heading}
          </h1>
          <div className="relative flex items-center shadow-sm rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPage.placeholder}
              className="w-full pl-12 pr-10 py-3.5 text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-400 bg-transparent focus:outline-hidden"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        {query.trim() ? (
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              {t.searchPage.searchResultsCount(results.length)}
            </div>

            {results.length === 0 ? (
              <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {t.searchPage.noToolsFound(query)}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {t.searchPage.noToolsHint}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => onNavigate(tool.route)}
                    className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all text-left group shadow-2xs flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <span className="text-[11px] font-medium text-slate-400">
                        {tool.categoryName}
                      </span>
                      <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mt-1">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {tool.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      <span>{t.searchPage.openTool}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
              {t.searchPage.popularHeading}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {popularTools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => onNavigate(tool.route)}
                  className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all text-left group shadow-2xs flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <span className="text-[11px] font-medium text-slate-400">
                      {tool.categoryName}
                    </span>
                    <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mt-1">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {tool.shortDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    <span>{t.searchPage.openTool}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
