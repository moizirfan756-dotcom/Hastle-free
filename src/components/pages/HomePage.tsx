import React, { useState } from 'react';
import {
  Search,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  ChevronDown,
  Minimize2,
  Maximize2,
  Repeat,
  Sparkles,
  Crop,
  Eraser,
  Type,
  Hash,
  Pilcrow,
  AlignLeft,
  ArrowLeftRight,
  Percent,
  BadgePercent,
  Calendar,
  BarChart2,
  TrendingUp,
  Files,
  Code,
  Clock,
  Trash2,
} from 'lucide-react';
import { getRecentTools, clearRecentTools } from '../../lib/tools/recent';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import {
  getLocalizedPopularTools,
  getLocalizedToolsByCategory,
  getLocalizedToolBySlug,
  localizeTool,
} from '../../lib/i18n/toolTranslations';
import { ToolItem } from '../../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Minimize2Icon: <Minimize2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  Maximize2Icon: <Maximize2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  RepeatIcon: <Repeat className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  SparklesIcon: <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  CropIcon: <Crop className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  EraserIcon: <Eraser className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  TypeIcon: <Type className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  HashIcon: <Hash className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  PilcrowIcon: <Pilcrow className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  AlignLeftIcon: <AlignLeft className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  ArrowLeftRightIcon: <ArrowLeftRight className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  PercentIcon: <Percent className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  BadgePercentIcon: <BadgePercent className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  CalendarIcon: <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  BarChart2Icon: <BarChart2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  TrendingUpIcon: <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  FilesIcon: <Files className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
  CodeIcon: <Code className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
};

const SHORTCUT_SLUGS = [
  'image-compressor',
  'percentage-calculator',
  'word-counter',
  'watermark-remover',
  'age-calculator',
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenSearch }) => {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [rawRecentTools, setRawRecentTools] = useState<ToolItem[]>(() => getRecentTools());

  const recentTools = rawRecentTools.map((tool) => localizeTool(tool, language));

  const handleClearRecent = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearRecentTools();
    setRawRecentTools([]);
  };

  const popularTools = getLocalizedPopularTools(language);
  const imageTools = getLocalizedToolsByCategory('image', language);
  const textTools = getLocalizedToolsByCategory('text', language);
  const calcTools = getLocalizedToolsByCategory('calculators', language);

  const shortcutTools = SHORTCUT_SLUGS.map((slug) => getLocalizedToolBySlug(slug, language)).filter(
    (tool): tool is ToolItem => Boolean(tool)
  );

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      onOpenSearch();
    }
  };

  const whyIcons = [
    {
      bg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      bg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
      icon: <Zap className="w-5 h-5" />,
    },
    {
      bg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
      icon: <Lock className="w-5 h-5" />,
    },
  ];

  return (
    <div className="w-full bg-slate-50/40 dark:bg-slate-950">
      
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          
          {/* Brand trust pill - quiet unboxed text */}
          <div className="inline-flex items-center gap-2 text-xs text-indigo-700 dark:text-indigo-300 font-semibold mb-4 px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 rounded-full border border-indigo-200 dark:border-indigo-800">
            <span>{t.home.trustBanner}</span>
          </div>

          {/* Master Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight" style={{ textWrap: 'balance' }}>
            {t.home.heroHeadline}
          </h1>

          {/* Supporting Text */}
          <p className="mt-4 text-base sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t.home.heroSubtitle}
          </p>

          {/* Prominent Search Bar */}
          <form
            onSubmit={handleHeroSearchSubmit}
            className="mt-8 max-w-2xl mx-auto relative flex items-center"
          >
            <div className="relative w-full shadow-lg rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 bg-white dark:bg-slate-900 transition-all">
              <Search className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.home.searchPlaceholder}
                className="w-full pl-12 pr-28 py-4 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-hidden"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 px-4 text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>{t.home.searchButton}</span>
                <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
              </button>
            </div>
          </form>

          {/* Popular Tool Shortcuts */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-slate-400">{t.home.popularShortcutsLabel}</span>
            {shortcutTools.map((shortcut) => (
              <button
                key={shortcut.id}
                onClick={() => onNavigate(shortcut.route)}
                className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md transition-colors cursor-pointer"
              >
                {shortcut.name}
              </button>
            ))}
          </div>

          {/* Trust Statement */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t.home.trustPrivacy}</span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>{t.home.trustSpeed}</span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <div className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-indigo-500" />
              <span>{t.home.trustNoAccounts}</span>
            </div>
          </div>

        </div>
      </section>

      {/* Recently Used Section (Conditional: only shown when user has accessed tools) */}
      {recentTools.length > 0 && (
        <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/60 shadow-2xs">
                <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {t.home.recentlyUsedTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {recentTools.length === 1
                    ? t.home.recentlyUsedSubtitleSingle
                    : t.home.recentlyUsedSubtitleMulti(recentTools.length)}
                </p>
              </div>
            </div>

            <button
              onClick={handleClearRecent}
              className="text-xs text-slate-400 hover:text-red-600 dark:hover:text-red-400 flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 border border-transparent hover:border-red-100 dark:hover:border-red-900/40 transition-colors cursor-pointer"
              title={t.home.clearHistoryTitle}
              aria-label={t.home.clearHistoryTitle}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-medium">{t.home.clearHistory}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentTools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => onNavigate(tool.route)}
                className="group p-5 bg-white dark:bg-slate-900 rounded-xl border border-indigo-100/80 dark:border-indigo-950/60 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all text-left shadow-2xs flex flex-col justify-between cursor-pointer relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/60">
                      {ICON_MAP[tool.icon] || <Zap className="w-5 h-5 text-indigo-600" />}
                    </div>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {tool.categoryName}
                    </span>
                  </div>

                  <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {tool.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-normal">
                    <Clock className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
                    <span>{t.home.resumeTool}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Popular Tools Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.home.popularTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t.home.popularSubtitle}
            </p>
          </div>
          <button
            onClick={() => onNavigate('/tools')}
            className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>{t.home.exploreAllTools}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularTools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onNavigate(tool.route)}
              className="group p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all text-left shadow-2xs flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/60">
                    {ICON_MAP[tool.icon] || <Zap className="w-5 h-5 text-indigo-600" />}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">
                    {tool.categoryName}
                  </span>
                </div>

                <h3 className="font-semibold text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {tool.shortDescription}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <span>{t.home.openTool}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Categorized Showcase Sections */}
      <section className="py-12 bg-white dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Category 1: Image Tools */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {t.home.imageToolsTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.home.imageToolsSubtitle}
                </p>
              </div>
              <button
                onClick={() => onNavigate('/categories/image-tools')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer shrink-0 ml-4"
              >
                {t.home.viewCategory}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {imageTools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => onNavigate(tool.route)}
                  className="p-4 bg-slate-50/70 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/80 transition-all text-left cursor-pointer group flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                    {ICON_MAP[tool.icon]}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                      {tool.shortDescription}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Category 2: Text Tools */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {t.home.textToolsTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.home.textToolsSubtitle}
                </p>
              </div>
              <button
                onClick={() => onNavigate('/categories/text-tools')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer shrink-0 ml-4"
              >
                {t.home.viewCategory}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {textTools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => onNavigate(tool.route)}
                  className="p-4 bg-slate-50/70 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/80 transition-all text-left cursor-pointer group flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                    {ICON_MAP[tool.icon]}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                      {tool.shortDescription}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Category 3: Calculators */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {t.home.calculatorsTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  {t.home.calculatorsSubtitle}
                </p>
              </div>
              <button
                onClick={() => onNavigate('/categories/calculators')}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer shrink-0 ml-4"
              >
                {t.home.viewCategory}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {calcTools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => onNavigate(tool.route)}
                  className="p-4 bg-slate-50/70 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/80 transition-all text-left cursor-pointer group flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-900 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                    {ICON_MAP[tool.icon]}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                      {tool.shortDescription}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Why Hastle Free? Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.home.whyTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2">
            {t.home.whySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.home.whyCards.map((card, i) => (
            <div key={i} className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <div className={`w-10 h-10 rounded-lg ${whyIcons[i].bg} flex items-center justify-center mb-4`}>
                {whyIcons[i].icon}
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                {card.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 bg-slate-100/60 dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.home.howTitle}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {t.home.howSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.home.howSteps.map((step, i) => (
              <div key={i} className="p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 relative">
                <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono mb-2">
                  0{i + 1}.
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-1">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.home.faqTitle}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {t.home.faqSubtitle}
          </p>
        </div>

        <div className="space-y-3">
          {t.home.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left font-semibold text-sm sm:text-base text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
