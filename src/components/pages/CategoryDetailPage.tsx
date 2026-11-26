import React from 'react';
import { ChevronRight, ArrowRight, Clock } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { getLocalizedCategories, getLocalizedToolsByCategory } from '../../lib/i18n/toolTranslations';
import { ToolCategory } from '../../types';

interface CategoryDetailPageProps {
  categorySlug: string;
  onNavigate: (path: string) => void;
}

export const CategoryDetailPage: React.FC<CategoryDetailPageProps> = ({
  categorySlug,
  onNavigate,
}) => {
  const { language, t } = useLanguage();
  const categories = getLocalizedCategories(language);

  // Normalize slug to category ID
  const cleanSlug = categorySlug.replace(/-tools$/, '');
  const categoryInfo = categories.find(
    (c) => c.slug === categorySlug || c.id === cleanSlug || c.slug === `${categorySlug}-tools`
  );

  const categoryId = (categoryInfo?.id || 'image') as ToolCategory;
  const tools = getLocalizedToolsByCategory(categoryId, language);
  const isRoadmapCategory = categoryId === 'pdf' || categoryId === 'developer';

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-6">
          <button
            onClick={() => onNavigate('/')}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {t.categoryDetail.home}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <button
            onClick={() => onNavigate('/categories')}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {t.categoryDetail.categories}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-900 dark:text-white font-medium">
            {categoryInfo?.name || t.categoryDetail.defaultCategoryName}
          </span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            {categoryInfo?.name || t.categoryDetail.defaultCategoryTools}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            {categoryInfo?.description}
          </p>
        </div>

        {/* If Roadmap Category */}
        {isRoadmapCategory ? (
          <div className="space-y-8">
            <div className="p-6 sm:p-8 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-2">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>{t.categoryDetail.roadmapNotice}</span>
              </div>
              <h2 className="text-lg font-bold text-amber-950 dark:text-amber-100">
                {t.categoryDetail.roadmapHeading(categoryInfo?.name || '')}
              </h2>
              <p className="text-xs sm:text-sm text-amber-900/80 dark:text-amber-200/80 mt-2 max-w-3xl leading-relaxed">
                {t.categoryDetail.roadmapBody}
              </p>
            </div>

            {/* Planned Tools Preview Cards */}
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                {t.categoryDetail.upcomingToolsHeading}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tools.map((tool) => (
                  <div
                    key={tool.id}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  >
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-slate-900 dark:text-white text-base">
                        {tool.name}
                      </span>
                      <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                        {t.categoryDetail.plannedBadge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {tool.fullDescription}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Back to Live Tools Link */}
            <div className="pt-6">
              <button
                onClick={() => onNavigate('/tools')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <span>{t.categoryDetail.browseLiveTools}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          /* Active Category Tools Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => onNavigate(tool.route)}
                className="group p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all text-left shadow-2xs flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3 text-slate-400">
                    <span>{tool.categoryName}</span>
                    {tool.badge && (
                      <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-[11px]">
                        {tool.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>{t.categoryDetail.openTool}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
