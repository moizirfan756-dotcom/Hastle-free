import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { getLocalizedCategories, getLocalizedToolBySlug } from '../../lib/i18n/toolTranslations';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();
  const categories = getLocalizedCategories(language);
  const popularSlugs = [
    'image-compressor',
    'percentage-calculator',
    'word-counter',
    'watermark-remover',
    'age-calculator',
  ];
  const quickTools = popularSlugs
    .map((slug) => getLocalizedToolBySlug(slug, language))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand & Mission column */}
          <div className="col-span-2">
            <button
              onClick={() => onNavigate('/')}
              className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-lg mb-3 cursor-pointer text-left"
            >
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                H
              </div>
              <span>Hastle Free</span>
            </button>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-4 leading-relaxed">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{t.footer.privacyGuaranteed}</span>
            </div>
          </div>

          {/* Categories column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              {t.footer.categoriesHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate(`/categories/${cat.slug}`)}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Tools column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              {t.footer.popularToolsHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              {quickTools.map((tool) => (
                <li key={tool.id}>
                  <button
                    onClick={() => onNavigate(tool.route)}
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                  >
                    {tool.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate('/tools')}
                  className="text-indigo-600 dark:text-indigo-400 hover:underline transition-colors cursor-pointer font-medium text-left"
                >
                  {t.footer.viewAllTools}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Company column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-3">
              {t.footer.companyLegalHeading}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('/about')}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.aboutUs}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.contact}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/faq')}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.faq}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/privacy')}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.privacyPolicy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/terms')}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.termsOfService}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/cookies')}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.cookiePolicy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/disclaimer')}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.disclaimer}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {t.footer.copyrightSuffix}</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('/privacy')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {t.footer.zeroLogPrivacy}
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onNavigate('/disclaimer')}
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {t.footer.standardDisclaimer}
            </button>
            <span aria-hidden="true">·</span>
            <span>{t.footer.noCookiesForCore}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
