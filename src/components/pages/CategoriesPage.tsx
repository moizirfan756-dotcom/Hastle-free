import React from 'react';
import { ArrowRight, Image as ImageIcon, FileText, Calculator, Files, Code } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { getLocalizedCategories } from '../../lib/i18n/toolTranslations';

interface CategoriesPageProps {
  onNavigate: (path: string) => void;
}

const CAT_ICONS: Record<string, React.ReactNode> = {
  ImageIcon: <ImageIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
  FileTextIcon: <FileText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
  CalculatorIcon: <Calculator className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
  FilesIcon: <Files className="w-6 h-6 text-slate-400" />,
  CodeIcon: <Code className="w-6 h-6 text-slate-400" />,
};

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();
  const categories = getLocalizedCategories(language);

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block mb-1">
            {t.categoriesPage.taxonomyTag}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.categoriesPage.heading}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
            {t.categoriesPage.subtitle}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const isRoadmap = cat.toolCount === 0;

            return (
              <button
                key={cat.id}
                onClick={() => onNavigate(`/categories/${cat.slug}`)}
                className="group p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all text-left shadow-2xs flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/60">
                      {CAT_ICONS[cat.icon]}
                    </div>
                    <span className="text-xs font-semibold text-slate-500 font-mono">
                      {isRoadmap ? t.categoriesPage.roadmapBadge : t.categoriesPage.activeToolsCount(cat.toolCount)}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>{isRoadmap ? t.categoriesPage.viewRoadmap : t.categoriesPage.exploreCategory}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
