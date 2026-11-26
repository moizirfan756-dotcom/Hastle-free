/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ToastProvider } from './components/common/Toast';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { LanguageProvider, useLanguage } from './lib/i18n/LanguageContext';
import { getLocalizedToolBySlug, getLocalizedCategories } from './lib/i18n/toolTranslations';

// Pages
import { HomePage } from './components/pages/HomePage';
import { AllToolsPage } from './components/pages/AllToolsPage';
import { CategoriesPage } from './components/pages/CategoriesPage';
import { CategoryDetailPage } from './components/pages/CategoryDetailPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { PrivacyPage } from './components/pages/PrivacyPage';
import { TermsPage } from './components/pages/TermsPage';
import { CookiesPage } from './components/pages/CookiesPage';
import { DisclaimerPage } from './components/pages/DisclaimerPage';
import { FaqPage } from './components/pages/FaqPage';
import { SearchPage } from './components/pages/SearchPage';
import { NotFoundPage } from './components/pages/NotFoundPage';

// Shared Tool Layout & Tool Components
import { ToolLayout } from './components/tools/ToolLayout';
import { generateToolSeoMetadata, applyPageSeo } from './lib/seo/meta';
import { recordRecentTool } from './lib/tools/recent';

// Image Tools
import { ImageCompressorTool } from './components/tools/image/ImageCompressorTool';
import { ImageResizerTool } from './components/tools/image/ImageResizerTool';
import { JpgToPngTool } from './components/tools/image/JpgToPngTool';
import { WebpConverterTool } from './components/tools/image/WebpConverterTool';
import { ImageCropperTool } from './components/tools/image/ImageCropperTool';
import { WatermarkRemoverTool } from './components/tools/image/WatermarkRemoverTool';

// Text Tools
import { WordCounterTool } from './components/tools/text/WordCounterTool';
import { CharacterCounterTool } from './components/tools/text/CharacterCounterTool';
import { CaseConverterTool } from './components/tools/text/CaseConverterTool';
import { RemoveExtraSpacesTool } from './components/tools/text/RemoveExtraSpacesTool';
import { TextReverserTool } from './components/tools/text/TextReverserTool';

// Calculators
import { PercentageCalculatorTool } from './components/tools/calculators/PercentageCalculatorTool';
import { DiscountCalculatorTool } from './components/tools/calculators/DiscountCalculatorTool';
import { AgeCalculatorTool } from './components/tools/calculators/AgeCalculatorTool';
import { AverageCalculatorTool } from './components/tools/calculators/AverageCalculatorTool';
import { ProfitMarginCalculatorTool } from './components/tools/calculators/ProfitMarginCalculatorTool';

function AppContent() {
  const { language, t } = useLanguage();
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('hastlefree_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  // Sync theme with HTML class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('hastlefree_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('hastlefree_theme', 'light');
    }
  }, [isDarkMode]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update Canonical, Open Graph, Twitter, and Schema.org JSON-LD tags
  useEffect(() => {
    const cleanPath = currentPath.replace(/\/+$/, '') || '/';
    if (cleanPath.startsWith('/tools/')) {
      const slug = cleanPath.replace('/tools/', '');
      const tool = getLocalizedToolBySlug(slug, language);
      if (tool) {
        recordRecentTool(slug);
        const meta = generateToolSeoMetadata({ tool });
        applyPageSeo(meta);
        document.title = `${tool.name} — ${t.seo.toolTitleSuffix}`;
        return;
      }
    }

    // Non-tool pages
    let pageTitle = t.seo.homeTitle;
    let pageDescription = t.seo.homeDesc;

    if (cleanPath === '/tools') {
      pageTitle = t.seo.allToolsTitle;
      pageDescription = t.seo.allToolsDesc;
    } else if (cleanPath === '/categories') {
      pageTitle = t.seo.categoriesTitle;
      pageDescription = t.seo.categoriesDesc;
    } else if (cleanPath.startsWith('/categories/')) {
      const catSlug = cleanPath.replace('/categories/', '');
      const cats = getLocalizedCategories(language);
      const matchedCat = cats.find(
        (c) => c.slug === catSlug || c.id === catSlug.replace(/-tools$/, '')
      );
      const catDisplayName = matchedCat?.name || catSlug.replace('-', ' ');
      pageTitle = t.seo.categoryDetailTitle(catDisplayName);
      pageDescription = t.seo.categoryDetailDesc(catDisplayName);
    } else if (cleanPath === '/about') {
      pageTitle = t.seo.aboutTitle;
      pageDescription = t.seo.aboutDesc;
    } else if (cleanPath === '/contact') {
      pageTitle = t.seo.contactTitle;
      pageDescription = t.seo.contactDesc;
    } else if (cleanPath === '/faq') {
      pageTitle = t.seo.faqTitle;
      pageDescription = t.seo.faqDesc;
    } else if (cleanPath === '/privacy') {
      pageTitle = t.seo.privacyTitle;
      pageDescription = t.seo.privacyDesc;
    } else if (cleanPath === '/terms') {
      pageTitle = t.seo.termsTitle;
    } else if (cleanPath === '/cookies') {
      pageTitle = t.seo.cookiesTitle;
    } else if (cleanPath === '/disclaimer') {
      pageTitle = t.seo.disclaimerTitle;
    } else if (cleanPath.startsWith('/search')) {
      const urlParams = new URLSearchParams(window.location.search);
      const query = urlParams.get('q') || '';
      pageTitle = t.seo.searchTitle(query);
    }

    const meta = generateToolSeoMetadata({
      pageTitle,
      pageDescription,
      pathname: cleanPath,
    });
    applyPageSeo(meta);
    document.title = pageTitle;
  }, [currentPath, language, t]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (path: string) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState(null, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Route dispatcher
  const renderRoute = () => {
    const path = currentPath.replace(/\/+$/, '') || '/';

    // 1. Core pages
    if (path === '/') {
      return <HomePage onNavigate={handleNavigate} onOpenSearch={() => setIsSearchOpen(true)} />;
    }

    if (path === '/tools') {
      return <AllToolsPage onNavigate={handleNavigate} />;
    }

    if (path === '/categories') {
      return <CategoriesPage onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/categories/')) {
      const catSlug = path.replace('/categories/', '');
      return <CategoryDetailPage categorySlug={catSlug} onNavigate={handleNavigate} />;
    }

    if (path === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }

    if (path === '/contact') {
      return <ContactPage />;
    }

    if (path === '/privacy') {
      return <PrivacyPage />;
    }

    if (path === '/terms') {
      return <TermsPage />;
    }

    if (path === '/cookies') {
      return <CookiesPage />;
    }

    if (path === '/disclaimer') {
      return <DisclaimerPage />;
    }

    if (path === '/faq') {
      return <FaqPage onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/search')) {
      const urlParams = new URLSearchParams(window.location.search);
      const query = urlParams.get('q') || '';
      return <SearchPage initialQuery={query} onNavigate={handleNavigate} />;
    }

    // 2. Individual Tool Routes (/tools/:slug)
    if (path.startsWith('/tools/')) {
      const slug = path.replace('/tools/', '');
      const tool = getLocalizedToolBySlug(slug, language);

      if (tool) {
        let toolComponent: React.ReactNode = null;
        switch (tool.slug) {
          case 'image-compressor':
            toolComponent = <ImageCompressorTool />;
            break;
          case 'image-resizer':
            toolComponent = <ImageResizerTool />;
            break;
          case 'jpg-to-png':
            toolComponent = <JpgToPngTool />;
            break;
          case 'webp-converter':
            toolComponent = <WebpConverterTool />;
            break;
          case 'image-cropper':
            toolComponent = <ImageCropperTool />;
            break;
          case 'watermark-remover':
            toolComponent = <WatermarkRemoverTool />;
            break;
          case 'word-counter':
            toolComponent = <WordCounterTool />;
            break;
          case 'character-counter':
            toolComponent = <CharacterCounterTool />;
            break;
          case 'case-converter':
            toolComponent = <CaseConverterTool />;
            break;
          case 'remove-extra-spaces':
            toolComponent = <RemoveExtraSpacesTool />;
            break;
          case 'text-reverser':
            toolComponent = <TextReverserTool />;
            break;
          case 'percentage-calculator':
            toolComponent = <PercentageCalculatorTool />;
            break;
          case 'discount-calculator':
            toolComponent = <DiscountCalculatorTool />;
            break;
          case 'age-calculator':
            toolComponent = <AgeCalculatorTool />;
            break;
          case 'average-calculator':
            toolComponent = <AverageCalculatorTool />;
            break;
          case 'profit-margin-calculator':
            toolComponent = <ProfitMarginCalculatorTool />;
            break;
          default:
            toolComponent = <div>{t.toolLayout.maintenance}</div>;
        }

        return (
          <ToolLayout tool={tool} onNavigate={handleNavigate}>
            {toolComponent}
          </ToolLayout>
        );
      }
    }

    // 3. Fallback / 404
    document.title = t.seo.notFoundTitle;
    return <NotFoundPage onNavigate={handleNavigate} onOpenSearch={() => setIsSearchOpen(true)} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-150">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />

      <div className="flex-1">
        {renderRoute()}
      </div>

      <Footer onNavigate={handleNavigate} />

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </LanguageProvider>
  );
}
