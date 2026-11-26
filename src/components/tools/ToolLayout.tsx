import React, { useState } from 'react';
import { ChevronRight, ShieldCheck, ChevronDown, ArrowRight } from 'lucide-react';
import { ToolItem } from '../../types';
import { AdPlaceholder } from '../common/AdPlaceholder';
import { ToolRatingWidget } from './ToolRatingWidget';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { getLocalizedRelatedTools } from '../../lib/i18n/toolTranslations';

interface ToolLayoutProps {
  tool: ToolItem;
  children: React.ReactNode;
  onNavigate: (path: string) => void;
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({
  tool,
  children,
  onNavigate,
}) => {
  const { language, t } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const relatedTools = getLocalizedRelatedTools(tool.id, language, 3);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-slate-50/60 dark:bg-slate-950 min-h-screen pb-16">
      {/* Top Banner / Breadcrumb Area */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <button
              onClick={() => onNavigate('/')}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {t.toolLayout.home}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <button
              onClick={() => onNavigate(`/categories/${tool.category}-tools`)}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {tool.categoryName}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 dark:text-slate-100 font-medium truncate">
              {tool.name}
            </span>
          </nav>

          {/* Header Title & Short Description */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {tool.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                {tool.shortDescription}
              </p>
            </div>

            {/* Privacy indicator - quiet unboxed text per Zero-Pill discipline */}
            <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 shrink-0 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{t.toolLayout.clientSidePrivacy}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Tool Container */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-6">
        
        {/* Workspace Card */}
        <section
          aria-label="Interactive Tool Workspace"
          className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-4 sm:p-6 lg:p-8"
        >
          {children}
        </section>

        {/* Ad Placeholder (Zero space when unconfigured) */}
        <AdPlaceholder slotId="tool-page-middle" />

        {/* 5-Star Performance Rating & Feedback Widget */}
        <ToolRatingWidget toolSlug={tool.slug} toolName={tool.name} />

        {/* Step-by-Step Instructions & Use Cases Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Instructions */}
          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              {t.toolLayout.howToUse(tool.name)}
            </h2>
            <div className="space-y-4">
              {tool.instructions.map((inst) => (
                <div key={inst.step} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-800">
                    {inst.step}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {inst.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {inst.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Use Cases */}
          <section className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              {t.toolLayout.commonUseCases}
            </h2>
            <div className="space-y-4">
              {tool.useCases.map((uc, idx) => (
                <div key={idx} className="border-b border-slate-100 dark:border-slate-800/80 pb-3 last:border-b-0 last:pb-0">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {uc.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {uc.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* Technical & Supported Formats Note */}
        {(tool.supportedFormats || tool.technicalNotes) && (
          <section className="mt-8 bg-slate-100/70 dark:bg-slate-900/40 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              {t.toolLayout.specsHeading}
            </h3>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-300">
              {tool.supportedFormats && (
                <div>
                  <span className="font-medium text-slate-900 dark:text-white">{t.toolLayout.supportedFormats}</span>{' '}
                  {tool.supportedFormats.join(', ')}
                </div>
              )}
              {tool.technicalNotes && tool.technicalNotes.map((note, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        {tool.faqs && tool.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              {t.toolLayout.faqHeading}
            </h2>
            <div className="space-y-3">
              {tool.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-4 text-left font-semibold text-sm text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'transform rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Related Tools */}
        <section className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            {t.toolLayout.relatedTools}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedTools.map((rel) => (
              <button
                key={rel.id}
                onClick={() => onNavigate(rel.route)}
                className="group p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all text-left shadow-xs cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                    {rel.categoryName}
                  </span>
                  <h3 className="font-semibold text-sm text-slate-900 dark:text-white mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {rel.shortDescription}
                  </p>
                </div>
                <div className="mt-3 flex items-center text-xs font-medium text-indigo-600 dark:text-indigo-400 gap-1">
                  <span>{t.toolLayout.openTool}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
};
