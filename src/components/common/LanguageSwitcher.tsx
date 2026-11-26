import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { SUPPORTED_LANGUAGES, Language } from '../../lib/i18n/translations';

interface LanguageSwitcherProps {
  variant?: 'compact' | 'full';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ variant = 'compact' }) => {
  const { language, setLanguage, t } = useLanguage();

  const handleSelect = (code: Language) => {
    if (code !== language) {
      setLanguage(code);
    }
  };

  if (variant === 'full') {
    return (
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <span>{t.nav.languageLabel}</span>
        </div>
        <div
          role="group"
          aria-label={t.nav.languageLabel}
          className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
        >
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isActive = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang.code)}
                aria-pressed={isActive}
                aria-label={lang.code === 'en' ? t.nav.switchToEnglish : t.nav.switchToSpanish}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-2xs font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
    >
      <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-1 shrink-0 hidden sm:block" aria-hidden="true" />
      {SUPPORTED_LANGUAGES.map((lang) => {
        const isActive = language === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => handleSelect(lang.code)}
            aria-pressed={isActive}
            aria-label={lang.code === 'en' ? t.nav.switchToEnglish : t.nav.switchToSpanish}
            title={lang.nativeLabel}
            className={`px-2 py-1 text-[11px] font-semibold rounded-md transition-all cursor-pointer ${
              isActive
                ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-2xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {lang.shortLabel}
          </button>
        );
      })}
    </div>
  );
};
