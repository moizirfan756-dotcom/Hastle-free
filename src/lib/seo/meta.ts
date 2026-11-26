import { ToolItem, ToolCategory } from '../../types';

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  openGraph: {
    title: string;
    description: string;
    url: string;
    type: 'website' | 'article';
    siteName: string;
    image?: string;
  };
  twitter: {
    card: 'summary' | 'summary_large_image';
    title: string;
    description: string;
    image?: string;
  };
  jsonLd: Record<string, any>;
}

export interface SeoConfig {
  baseUrl?: string;
  tool?: ToolItem;
  pageTitle?: string;
  pageDescription?: string;
  pathname?: string;
  ogImage?: string;
}

/**
 * Returns the base deployment URL, preferring window.location or configured environment variables.
 */
export function getBaseUrl(fallback: string = 'https://ais-dev-qzzxiqcylbyukkjryybfou-663706724675.asia-southeast1.run.app'): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  return fallback;
}

/**
 * Maps a tool's internal category to a valid Schema.org applicationCategory.
 */
function getApplicationCategory(category: ToolCategory): string {
  switch (category) {
    case 'image':
      return 'MultimediaApplication';
    case 'text':
      return 'UtilitiesApplication';
    case 'calculators':
      return 'BusinessApplication';
    case 'developer':
      return 'DeveloperApplication';
    default:
      return 'UtilitiesApplication';
  }
}

/**
 * Generates comprehensive SEO metadata, Open Graph cards, Twitter metadata,
 * and Schema.org structured data (JSON-LD) for any tool or page.
 */
export function generateToolSeoMetadata(config: SeoConfig): SeoMetadata {
  const baseUrl = config.baseUrl || getBaseUrl();
  const tool = config.tool;

  if (tool) {
    const canonicalUrl = `${baseUrl}${tool.route}`;
    const pageTitle = `${tool.name} — Free Online Tool | Hastle Free`;
    const pageDescription = tool.shortDescription.length > 155
      ? `${tool.shortDescription.slice(0, 152)}...`
      : tool.shortDescription;

    // 1. WebApplication Schema
    const webAppSchema: Record<string, any> = {
      '@type': 'WebApplication',
      '@id': `${canonicalUrl}#software`,
      name: tool.name,
      headline: tool.name,
      url: canonicalUrl,
      description: tool.fullDescription || tool.shortDescription,
      applicationCategory: getApplicationCategory(tool.category),
      operatingSystem: 'All (Web Browser, iOS, Android, macOS, Windows, Linux)',
      isAccessibleForFree: true,
      browserRequirements: 'Requires modern web browser with HTML5 Canvas and JavaScript enabled',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      creator: {
        '@type': 'Organization',
        name: 'Hastle Free',
        url: baseUrl,
      },
    };

    // 2. BreadcrumbList Schema
    const breadcrumbSchema: Record<string, any> = {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumbs`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: baseUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: tool.categoryName,
          item: `${baseUrl}/categories/${tool.category}-tools`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: tool.name,
          item: canonicalUrl,
        },
      ],
    };

    // 3. HowTo Schema (from instructions)
    let howToSchema: Record<string, any> | null = null;
    if (tool.instructions && tool.instructions.length > 0) {
      howToSchema = {
        '@type': 'HowTo',
        '@id': `${canonicalUrl}#howto`,
        name: `How to use the ${tool.name}`,
        description: `Step-by-step instructions for using the free online ${tool.name} on Hastle Free.`,
        step: tool.instructions.map((inst) => ({
          '@type': 'HowToStep',
          position: inst.step,
          name: inst.title,
          text: inst.description,
        })),
      };
    }

    // 4. FAQPage Schema (from tool FAQs)
    let faqSchema: Record<string, any> | null = null;
    if (tool.faqs && tool.faqs.length > 0) {
      faqSchema = {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: tool.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      };
    }

    // Consolidated Schema.org Graph
    const schemaGraph: any[] = [webAppSchema, breadcrumbSchema];
    if (howToSchema) schemaGraph.push(howToSchema);
    if (faqSchema) schemaGraph.push(faqSchema);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': schemaGraph,
    };

    return {
      title: pageTitle,
      description: pageDescription,
      canonicalUrl,
      openGraph: {
        title: pageTitle,
        description: pageDescription,
        url: canonicalUrl,
        type: 'website',
        siteName: 'Hastle Free',
        image: config.ogImage || `${baseUrl}/favicon.ico`,
      },
      twitter: {
        card: 'summary_large_image',
        title: pageTitle,
        description: pageDescription,
        image: config.ogImage || `${baseUrl}/favicon.ico`,
      },
      jsonLd,
    };
  }

  // Fallback for non-tool pages (e.g. Home, Categories, Legal)
  const pathname = config.pathname || (typeof window !== 'undefined' ? window.location.pathname : '/');
  const canonicalUrl = `${baseUrl}${pathname === '/' ? '' : pathname}`;
  const title = config.pageTitle || 'Hastle Free — Powerful Tools. Zero Hassle.';
  const description = config.pageDescription || 'Fast, private, free online tools for image compression, resizing, text processing, and everyday digital calculations.';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Hastle Free',
    url: baseUrl,
    description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return {
    title,
    description,
    canonicalUrl,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      siteName: 'Hastle Free',
      image: config.ogImage,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      image: config.ogImage,
    },
    jsonLd,
  };
}

/**
 * Dynamically applies title, canonical tags, Open Graph meta tags, and
 * structured data (JSON-LD) script to the document head in browser environments.
 */
export function applyPageSeo(meta: SeoMetadata): void {
  if (typeof document === 'undefined') return;

  // 1. Update Title
  document.title = meta.title;

  // Helper to get or create head elements
  const setMetaTag = (attr: 'name' | 'property', key: string, value: string) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  // 2. Meta description
  setMetaTag('name', 'description', meta.description);

  // 3. Canonical Tag
  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', meta.canonicalUrl);

  // 4. OpenGraph Tags
  setMetaTag('property', 'og:title', meta.openGraph.title);
  setMetaTag('property', 'og:description', meta.openGraph.description);
  setMetaTag('property', 'og:url', meta.openGraph.url);
  setMetaTag('property', 'og:type', meta.openGraph.type);
  setMetaTag('property', 'og:site_name', meta.openGraph.siteName);
  if (meta.openGraph.image) {
    setMetaTag('property', 'og:image', meta.openGraph.image);
  }

  // 5. Twitter Card Tags
  setMetaTag('name', 'twitter:card', meta.twitter.card);
  setMetaTag('name', 'twitter:title', meta.twitter.title);
  setMetaTag('name', 'twitter:description', meta.twitter.description);
  if (meta.twitter.image) {
    setMetaTag('name', 'twitter:image', meta.twitter.image);
  }

  // 6. JSON-LD Structured Data Script
  let jsonLdEl = document.getElementById('schema-structured-data') as HTMLScriptElement | null;
  if (!jsonLdEl) {
    jsonLdEl = document.createElement('script');
    jsonLdEl.setAttribute('type', 'application/ld+json');
    jsonLdEl.setAttribute('id', 'schema-structured-data');
    document.head.appendChild(jsonLdEl);
  }
  jsonLdEl.textContent = JSON.stringify(meta.jsonLd, null, 2);
}
