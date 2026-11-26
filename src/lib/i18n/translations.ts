export type Language = 'en' | 'es';

export const LANGUAGE_STORAGE_KEY = 'hastlefree_language';

export const SUPPORTED_LANGUAGES: Array<{
  code: Language;
  shortLabel: string;
  nativeLabel: string;
}> = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'es', shortLabel: 'ES', nativeLabel: 'Español' },
];

export interface TranslationDictionary {
  langName: string;
  nav: {
    allTools: string;
    categories: string;
    about: string;
    faq: string;
    contact: string;
    searchTools: string;
    openSearchLabel: string;
    switchToLight: string;
    switchToDark: string;
    toggleMobileMenu: string;
    browseCategories: string;
    languageLabel: string;
    switchToEnglish: string;
    switchToSpanish: string;
  };
  footer: {
    description: string;
    privacyGuaranteed: string;
    categoriesHeading: string;
    popularToolsHeading: string;
    companyLegalHeading: string;
    viewAllTools: string;
    aboutUs: string;
    contact: string;
    faq: string;
    privacyPolicy: string;
    termsOfService: string;
    cookiePolicy: string;
    disclaimer: string;
    copyrightSuffix: string;
    zeroLogPrivacy: string;
    standardDisclaimer: string;
    noCookiesForCore: string;
  };
  searchModal: {
    placeholder: string;
    clearInputLabel: string;
    searchResultsCount: (count: number) => string;
    popularToolsHeading: string;
    noToolsFound: (query: string) => string;
    noToolsHint: string;
    toNavigate: string;
    toSelect: string;
    clientSideTag: string;
  };
  home: {
    trustBanner: string;
    heroHeadline: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    popularShortcutsLabel: string;
    trustPrivacy: string;
    trustSpeed: string;
    trustNoAccounts: string;
    recentlyUsedTitle: string;
    recentlyUsedSubtitleSingle: string;
    recentlyUsedSubtitleMulti: (count: number) => string;
    clearHistory: string;
    clearHistoryTitle: string;
    resumeTool: string;
    popularTitle: string;
    popularSubtitle: string;
    exploreAllTools: string;
    openTool: string;
    imageToolsTitle: string;
    imageToolsSubtitle: string;
    textToolsTitle: string;
    textToolsSubtitle: string;
    calculatorsTitle: string;
    calculatorsSubtitle: string;
    viewCategory: string;
    whyTitle: string;
    whySubtitle: string;
    whyCards: Array<{ title: string; description: string }>;
    howTitle: string;
    howSubtitle: string;
    howSteps: Array<{ title: string; description: string }>;
    faqTitle: string;
    faqSubtitle: string;
    faqs: Array<{ q: string; a: string }>;
  };
  allTools: {
    directoryTag: string;
    heading: (count: number) => string;
    subtitle: string;
    tabAll: (count: number) => string;
    tabImage: string;
    tabText: string;
    tabCalculators: string;
    filterPlaceholder: string;
    noMatchesTitle: string;
    noMatchesSubtitle: string;
    resetFilters: string;
    openTool: string;
  };
  categoriesPage: {
    taxonomyTag: string;
    heading: string;
    subtitle: string;
    roadmapBadge: string;
    activeToolsCount: (count: number) => string;
    viewRoadmap: string;
    exploreCategory: string;
  };
  categoryDetail: {
    home: string;
    categories: string;
    defaultCategoryName: string;
    defaultCategoryTools: string;
    roadmapNotice: string;
    roadmapHeading: (categoryName: string) => string;
    roadmapBody: string;
    upcomingToolsHeading: string;
    plannedBadge: string;
    browseLiveTools: string;
    openTool: string;
  };
  toolLayout: {
    home: string;
    clientSidePrivacy: string;
    howToUse: (toolName: string) => string;
    commonUseCases: string;
    specsHeading: string;
    supportedFormats: string;
    faqHeading: string;
    relatedTools: string;
    openTool: string;
    maintenance: string;
  };
  toolRating: {
    heading: (toolName: string) => string;
    subtitle: string;
    ratePrompt: string;
    labels: [string, string, string, string, string];
    starAriaLabel: (star: number, label: string) => string;
    yourRating: (rating: number) => string;
    averageOutOfFive: string;
    ratingCount: (count: number) => string;
    noRatingsYet: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitCommentBtn: string;
    updateRatingHint: string;
    toastSubmitted: (rating: number) => string;
    toastCommentSaved: string;
    toastError: string;
    loading: string;
  };
  aboutPage: {
    tag: string;
    heading: string;
    subtitle: string;
    problemTitle: string;
    problemP1: string;
    problemP2Prefix: string;
    problemP2Highlight: string;
    pillarsTitle: string;
    pillars: Array<{ title: string; description: string }>;
    audienceTitle: string;
    audiences: Array<{ role: string; description: string }>;
    exploreCta: string;
    feedbackCta: string;
  };
  contactPage: {
    tag: string;
    heading: string;
    subtitle: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitIdle: string;
    submitLoading: string;
    errName: string;
    errEmail: string;
    errMessageLength: string;
    toastSuccess: string;
    toastFallback: string;
  };
  faqPage: {
    tag: string;
    heading: string;
    subtitle: string;
    bannerTitle: string;
    bannerSubtitle: string;
    contactSupport: string;
    faqs: Array<{ category: string; q: string; a: string }>;
  };
  searchPage: {
    heading: string;
    placeholder: string;
    searchResultsCount: (count: number) => string;
    noToolsFound: (query: string) => string;
    noToolsHint: string;
    popularHeading: string;
    openTool: string;
  };
  notFoundPage: {
    heading: string;
    subtitle: string;
    returnHome: string;
    searchTools: string;
    jumpHeading: string;
  };
  legal: {
    lastUpdated: string;
    privacy: {
      tag: string;
      heading: string;
      updatedLine: string;
      guaranteeLabel: string;
      guaranteeText: string;
      s1Title: string;
      s1Items: string[];
      s2Title: string;
      s2Body: string;
      s3Title: string;
      s3Body: string;
      s4Title: string;
      s4Body: string;
    };
    terms: {
      tag: string;
      heading: string;
      s1Title: string;
      s1Body: string;
      s2Title: string;
      s2Body1: string;
      s2Body2: string;
      s3Title: string;
      s3Body: string;
      s4Title: string;
      s4Body: string;
      s5Title: string;
      s5Body: string;
    };
    cookies: {
      tag: string;
      heading: string;
      s1Title: string;
      s1Body: string;
      s2Title: string;
      s2Body: string;
      s2Items: Array<{ label: string; keyName: string; desc: string }>;
      s3Title: string;
      s3Body: string;
    };
    disclaimer: {
      tag: string;
      heading: string;
      s1Title: string;
      s1Body: string;
      s2Title: string;
      s2Body: string;
      s3Title: string;
      s3Body: string;
    };
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    allToolsTitle: string;
    allToolsDesc: string;
    categoriesTitle: string;
    categoriesDesc: string;
    categoryDetailTitle: (catName: string) => string;
    categoryDetailDesc: (catName: string) => string;
    aboutTitle: string;
    aboutDesc: string;
    contactTitle: string;
    contactDesc: string;
    faqTitle: string;
    faqDesc: string;
    privacyTitle: string;
    privacyDesc: string;
    termsTitle: string;
    cookiesTitle: string;
    disclaimerTitle: string;
    searchTitle: (query?: string) => string;
    notFoundTitle: string;
    toolTitleSuffix: string;
  };
  toolUI: {
    wordCounter: {
      words: string;
      charsWithSpaces: string;
      charsWithoutSpaces: string;
      sentencesParagraphs: string;
      instruction: string;
      insertSample: string;
      placeholder: string;
      copyText: string;
      clear: string;
      topKeywords: string;
      toastCopied: string;
      toastCleared: string;
      toastSampleLoaded: string;
    };
    percentageCalculator: {
      modeOf: string;
      modeIsWhat: string;
      modeChange: string;
      pctLabel: string;
      totalLabel: string;
      partLabel: string;
      wholeLabel: string;
      fromLabel: string;
      toLabel: string;
      resultLabel: string;
      formulaLabel: string;
      copyResult: string;
      toastCopied: string;
      increaseLabel: string;
      decreaseLabel: string;
      noChangeLabel: string;
    };
    imageCompressor: {
      uploadTitle: string;
      uploadSubtitle: string;
      selectFileBtn: string;
      qualityLabel: string;
      outputFormat: string;
      viewCompressed: string;
      viewSplit: string;
      originalSize: string;
      compressedSize: string;
      savedLabel: string;
      downloadBtn: string;
      resetBtn: string;
      processing: string;
      toastLoaded: string;
      toastDownloaded: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    langName: 'English',
    nav: {
      allTools: 'All Tools',
      categories: 'Categories',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
      searchTools: 'Search tools',
      openSearchLabel: 'Open search dialog',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      toggleMobileMenu: 'Toggle mobile menu',
      browseCategories: 'Browse Categories',
      languageLabel: 'Select language',
      switchToEnglish: 'Switch language to English',
      switchToSpanish: 'Switch language to Spanish',
    },
    footer: {
      description:
        'Fast, trustworthy, free online utility platform. We process files directly in your browser with HTML5 and Web APIs — zero file uploads, zero accounts required, zero hassle.',
      privacyGuaranteed: '100% Client-Side Privacy Guaranteed',
      categoriesHeading: 'Categories',
      popularToolsHeading: 'Popular Tools',
      companyLegalHeading: 'Company & Legal',
      viewAllTools: 'View All 16 Tools →',
      aboutUs: 'About Us',
      contact: 'Contact',
      faq: 'FAQ',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      cookiePolicy: 'Cookie Policy',
      disclaimer: 'Disclaimer',
      copyrightSuffix: 'Hastle Free. Built for privacy, speed, and simplicity.',
      zeroLogPrivacy: 'Zero-Log Privacy',
      standardDisclaimer: 'Standard Disclaimer',
      noCookiesForCore: 'No Cookies For Core Tools',
    },
    searchModal: {
      placeholder: 'Search tools (e.g. compress image, percentage, word counter)...',
      clearInputLabel: 'Clear search input',
      searchResultsCount: (count) => `Search Results (${count})`,
      popularToolsHeading: 'Popular Tools',
      noToolsFound: (query) => `No tools found matching “${query}”`,
      noToolsHint: 'Try keywords like “compress”, “counter”, or “margin”.',
      toNavigate: 'to navigate',
      toSelect: 'to select',
      clientSideTag: '100% Free · Client-Side',
    },
    home: {
      trustBanner: 'Fast · Private · 100% Free Online Utilities',
      heroHeadline: 'Everything You Need. One Hassle-Free Place.',
      heroSubtitle:
        'Compress images, convert files, clean up text, and solve everyday tasks with powerful free online tools.',
      searchPlaceholder: 'Search 16+ free tools (e.g. compress image, percentage, word counter)...',
      searchButton: 'Search',
      popularShortcutsLabel: 'Popular Shortcuts:',
      trustPrivacy: '100% In-Browser Privacy',
      trustSpeed: 'Instant Local Processing',
      trustNoAccounts: 'No Accounts Required',
      recentlyUsedTitle: 'Recently Used',
      recentlyUsedSubtitleSingle: 'Quick access to the last utility used on this device.',
      recentlyUsedSubtitleMulti: (count) => `Quick access to the last ${count} utilities used on this device.`,
      clearHistory: 'Clear history',
      clearHistoryTitle: 'Clear recently used history',
      resumeTool: 'Resume Tool',
      popularTitle: 'Curated Popular Tools',
      popularSubtitle: 'The everyday utilities most trusted by students, creators, and freelancers.',
      exploreAllTools: 'Explore all 16 tools',
      openTool: 'Open Tool',
      imageToolsTitle: 'Image Tools',
      imageToolsSubtitle: 'Optimize, resize, crop, and convert images locally with zero cloud uploads.',
      textToolsTitle: 'Text Tools',
      textToolsSubtitle: 'Analyze reading speeds, track social limits, and sanitize messy whitespace.',
      calculatorsTitle: 'Calculators',
      calculatorsSubtitle: 'Instant math, finance, and age calculations with transparent formula explanations.',
      viewCategory: 'View Category →',
      whyTitle: 'Why Choose Hastle Free?',
      whySubtitle:
        'Built from first principles to prioritize honest speed, total user privacy, and zero unnecessary friction.',
      whyCards: [
        {
          title: '100% Client-Side Privacy',
          description:
            'Your files and photos never touch a remote cloud server. Everything processes inside your browser memory using HTML5 Canvas and native JavaScript.',
        },
        {
          title: 'Blazing Fast Speed',
          description:
            'No uploading gigabytes over slow internet connections or waiting in server job queues. Processing executes instantaneously on your local device hardware.',
        },
        {
          title: 'Zero Accounts & No Spam',
          description:
            'We never ask for your email address, passwords, or credit card. Just open the tool, get your task done in seconds, and get back to your life.',
        },
      ],
      howTitle: 'How It Works',
      howSubtitle: 'Three simple steps to finish your everyday digital tasks.',
      howSteps: [
        {
          title: 'Choose a Tool',
          description:
            'Browse our directory of 16 free image, text, and calculator utilities or search directly by task.',
        },
        {
          title: 'Provide Input',
          description:
            'Drop your image, paste your text, or enter numbers. Adjust quality, presets, or parameters in real time.',
        },
        {
          title: 'Download or Copy',
          description:
            'Download the optimized graphic or copy formatted calculations with one click. Zero hassle.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqSubtitle: 'Answers to common questions regarding privacy, performance, and supported formats.',
      faqs: [
        {
          q: 'Are tools on Hastle Free genuinely free?',
          a: 'Yes, 100% free. Every tool is accessible immediately without paywalls, subscription tiers, or credit card requirements.',
        },
        {
          q: 'Do you upload my private images or files to your server?',
          a: 'No. Hastle Free operates on a strict client-side first architecture. Image compression, cropping, format conversion, and calculations run locally inside your browser via HTML5 Canvas and JavaScript Web APIs. Your files never touch a remote server.',
        },
        {
          q: 'Do I need to create an account or sign in?',
          a: 'No accounts, logins, or passwords are required. You open the tool, do your work, and download the output immediately with zero friction.',
        },
        {
          q: 'Which browsers and devices are supported?',
          a: 'Hastle Free is fully responsive and tested on all modern mobile phones, tablets, and desktop computers running Chrome, Safari, Firefox, and Edge.',
        },
        {
          q: 'How does the Watermark Remover work?',
          a: 'Our watermark tool employs boundary-aware inpainting and multi-pass Laplace diffusion directly in your browser. It samples the surrounding background to smoothly fill the marked area. We clearly disclose that it is best suited for uniform, gradient, and textured backgrounds.',
        },
      ],
    },
    allTools: {
      directoryTag: 'Platform Directory',
      heading: (count) => `All Online Tools (${count})`,
      subtitle:
        'Browse our complete collection of fast, private in-browser utilities. 100% free with zero registration.',
      tabAll: (count) => `All Tools (${count})`,
      tabImage: 'Image Tools (6)',
      tabText: 'Text Tools (5)',
      tabCalculators: 'Calculators (5)',
      filterPlaceholder: 'Filter by keyword...',
      noMatchesTitle: 'No tools match your filter criteria.',
      noMatchesSubtitle: 'Try clearing your search query or selecting “All Tools”.',
      resetFilters: 'Reset Filters',
      openTool: 'Open Tool',
    },
    categoriesPage: {
      taxonomyTag: 'Browse Taxonomy',
      heading: 'Tool Categories',
      subtitle: 'Organized categories covering digital image retouching, text manipulation, and precision calculators.',
      roadmapBadge: 'Roadmap',
      activeToolsCount: (count) => `${count} active tools`,
      viewRoadmap: 'View Roadmap & Roadmap Notes',
      exploreCategory: 'Explore Tools in Category',
    },
    categoryDetail: {
      home: 'Home',
      categories: 'Categories',
      defaultCategoryName: 'Category',
      defaultCategoryTools: 'Category Tools',
      roadmapNotice: 'Roadmap Notice & Architecture Transparency',
      roadmapHeading: (categoryName) => `${categoryName} Are In Active Local Engineering`,
      roadmapBody:
        'To uphold our core promise of 100% zero-upload, zero-cost privacy, we are currently compiling WebAssembly client-side PDF and developer libraries. Rather than advertising nonexistent or half-built cloud mockups, we transparently mark these tools as upcoming in our next scheduled release.',
      upcomingToolsHeading: 'Upcoming Tools Planned for this Category:',
      plannedBadge: 'Planned',
      browseLiveTools: 'Browse Currently Live Tools (16 Available)',
      openTool: 'Open Tool',
    },
    toolLayout: {
      home: 'Home',
      clientSidePrivacy: '100% Client-Side Privacy',
      howToUse: (toolName) => `How to Use the ${toolName}`,
      commonUseCases: 'Common Use Cases',
      specsHeading: 'Specifications & Privacy Architecture',
      supportedFormats: 'Supported Formats:',
      faqHeading: 'Frequently Asked Questions',
      relatedTools: 'Related Tools',
      openTool: 'Open Tool',
      maintenance: 'Tool component under maintenance',
    },
    toolRating: {
      heading: (toolName) => `Rate ${toolName}`,
      subtitle: 'How did this tool perform for your task? Your feedback helps us prioritize improvements.',
      ratePrompt: 'Select a star rating (1 to 5)',
      labels: ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'],
      starAriaLabel: (star, label) => `Rate ${star} out of 5 stars (${label})`,
      yourRating: (rating) => `You rated this ${rating}/5`,
      averageOutOfFive: 'out of 5',
      ratingCount: (count) => (count === 1 ? '1 rating' : `${count} ratings`),
      noRatingsYet: 'No ratings yet · Be the first to rate',
      commentLabel: 'Optional performance note',
      commentPlaceholder: 'Share what worked well or what could be faster or clearer (optional)...',
      submitCommentBtn: 'Save Feedback Note',
      updateRatingHint: 'Click another star anytime to update your rating.',
      toastSubmitted: (rating) => `Thanks! Saved your ${rating}-star rating.`,
      toastCommentSaved: 'Feedback note saved. Thank you!',
      toastError: 'Could not save rating right now. Saved locally instead.',
      loading: 'Loading ratings...',
    },
    aboutPage: {
      tag: 'Our Purpose & Principles',
      heading: 'About Hastle Free',
      subtitle: 'We believe everyday online utilities should be fast, completely private, and free of annoying friction.',
      problemTitle: 'The Problem with Modern Tool Sites',
      problemP1:
        'Most online conversion and compression websites have become nearly unusable. They force visitors through popups, deceptive download buttons, mandatory account creation, intrusive tracking cookies, and upload queues that transmit your sensitive personal files to unknown third-party cloud servers.',
      problemP2Prefix: 'At Hastle Free, we asked a simple question:',
      problemP2Highlight:
        'Why send private photos and text across the internet when modern web browsers have the raw hardware power to process them directly?',
      pillarsTitle: 'Our Core Architecture Pillars',
      pillars: [
        {
          title: 'Client-Side First',
          description:
            'All image compression, cropping, resizing, and calculations execute entirely inside your device browser memory via HTML5 Canvas and native JavaScript.',
        },
        {
          title: 'Zero Accounts Required',
          description:
            'No sign-ups, no passwords to remember, and zero email harvesting. You arrive, get your work done, and leave with zero hassle.',
        },
        {
          title: 'Honest Transparency',
          description:
            'We state real capabilities and limitations clearly. For instance, our watermark remover honestly explains inpainting boundary limits rather than promising impossible AI magic.',
        },
      ],
      audienceTitle: 'Who We Build For',
      audiences: [
        {
          role: 'Students & Educators:',
          description: 'Word counts, character limits, reading duration benchmarks, and percentage formulas.',
        },
        {
          role: 'Freelancers & Creators:',
          description: 'Fast image compression, WebP conversions, and social media post length testing.',
        },
        {
          role: 'Small Business Owners:',
          description: 'Profit margins, retail markups, sale discounts, and unit sales taxes.',
        },
      ],
      exploreCta: 'Explore All 16 Tools',
      feedbackCta: 'Send Us Feedback →',
    },
    contactPage: {
      tag: 'Get in Touch',
      heading: 'Contact Support & Feedback',
      subtitle: 'Have a suggestion for a new tool or noticed an issue? Let our engineering team know.',
      successTitle: 'Thank You! Your Message Was Received.',
      successBody:
        'We appreciate your feedback and suggestions. Our team reviews all submissions to continually enhance our free utilities.',
      sendAnother: 'Send Another Note',
      nameLabel: 'Your Full Name',
      namePlaceholder: 'e.g. Alex Johnson',
      emailLabel: 'Email Address',
      emailPlaceholder: 'alex@example.com',
      subjectLabel: 'Subject (Optional)',
      subjectPlaceholder: 'e.g. Feature request for Image Compressor...',
      messageLabel: 'Your Message',
      messagePlaceholder: 'Write your feedback, bug report, or tool suggestions here...',
      submitIdle: 'Submit Message',
      submitLoading: 'Transmitting Message...',
      errName: 'Please provide your name.',
      errEmail: 'Please enter a valid email address.',
      errMessageLength: 'Message must be at least 10 characters long.',
      toastSuccess: 'Message transmitted successfully',
      toastFallback: 'Thank you for your feedback! Message received.',
    },
    faqPage: {
      tag: 'Help Center',
      heading: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about our privacy-first tools, performance, and supported formats.',
      bannerTitle: 'Still have a question or need assistance?',
      bannerSubtitle: 'Our engineering team is always glad to help. Send us a message anytime.',
      contactSupport: 'Contact Support',
      faqs: [
        {
          category: 'Privacy & Files',
          q: 'Do you upload or store my files on a server?',
          a: 'Never. Hastle Free utilizes modern HTML5 Web APIs (such as Canvas, Blob, and FileReader) to execute all processing directly in your browser. Your images and documents never leave your device.',
        },
        {
          category: 'Privacy & Files',
          q: 'How large of an image file can I compress or resize?',
          a: 'Since processing takes place within your browser memory, it is bounded only by your device RAM. In general, images up to 50MB and 8,000×8,000 pixels process effortlessly on modern phones and laptops.',
        },
        {
          category: 'Cost & Accounts',
          q: 'Is Hastle Free really 100% free?',
          a: 'Yes. All 16 tools are available to everyone without fees, paywalls, monthly quotas, or trial periods. We build for zero-cost operational sustainability.',
        },
        {
          category: 'Cost & Accounts',
          q: 'Why is no sign-in or account registration required?',
          a: 'We built Hastle Free around the principle of zero hassle. Online utilities should not require you to surrender your email address or generate another password just to compress a single photo.',
        },
        {
          category: 'Tools & Capabilities',
          q: 'Does converting JPG to PNG make my image clearer?',
          a: 'No. Converting lossy JPG to PNG maintains existing visual data without further degradation upon subsequent editing, but it cannot restore pixels or detail lost during the original JPEG compression.',
        },
        {
          category: 'Tools & Capabilities',
          q: 'How does the Watermark Remover work?',
          a: 'It uses boundary-aware inpainting and multi-pass Laplace diffusion. It samples adjacent background textures to blend over unwanted marks. It works best on clean, gradient, or uniform backgrounds like skies, water, or simple fabrics.',
        },
        {
          category: 'Tools & Capabilities',
          q: 'When will PDF and Developer tools be available?',
          a: 'We are actively engineering client-side WebAssembly solutions for PDF merging and JSON manipulation. Check our Categories page to view our roadmap.',
        },
      ],
    },
    searchPage: {
      heading: 'Search Tools',
      placeholder: 'Search by tool name, task, or keyword (e.g. compress, webp, words, margin)...',
      searchResultsCount: (count) => `Search Results (${count})`,
      noToolsFound: (query) => `No tools found matching “${query}”`,
      noToolsHint: 'Try searching for general keywords like “image”, “text”, or “calculator”.',
      popularHeading: 'Popular Tools You Might Need',
      openTool: 'Open Tool',
    },
    notFoundPage: {
      heading: 'Page Not Found',
      subtitle:
        'The tool or page you are looking for may have been moved or does not exist. Try searching our tool directory below.',
      returnHome: 'Return to Homepage',
      searchTools: 'Search Tools',
      jumpHeading: 'Or Jump Straight into a Popular Tool:',
    },
    legal: {
      lastUpdated: 'Last Updated: October 2026',
      privacy: {
        tag: 'Privacy First',
        heading: 'Privacy Policy',
        updatedLine: 'Last Updated: October 2026 · Transparent Client-Side Privacy Standards',
        guaranteeLabel: 'Core Privacy Guarantee:',
        guaranteeText:
          'Hastle Free operates on a client-side execution model. When you compress an image, convert files, count words, or perform calculations, all data processing takes place directly in your web browser memory. Your files, documents, and inputs are never uploaded to our servers.',
        s1Title: '1. Information We Do NOT Collect',
        s1Items: [
          'We do not upload or store your uploaded image files (JPG, PNG, WebP).',
          'We do not log or store text content pasted into our word or case counters.',
          'We do not record birth dates or numbers entered into our calculators.',
          'We do not require user account registrations, usernames, or passwords.',
        ],
        s2Title: '2. Technical Processing in Your Browser',
        s2Body:
          'Our utilities utilize modern HTML5 specifications, including HTMLCanvasElement, FileReader, and Blob Web APIs. When you select a photo, your browser reads the binary stream from your local file system, alters pixels in memory, and triggers a download link directly on your computer. Memory buffers are promptly garbage collected upon tab closure.',
        s3Title: '3. Contact Inquiries & Voluntary Data',
        s3Body:
          'If you voluntarily submit a message through our Contact page, we receive only the information you explicitly provide (your name, email address, and message content) for the sole purpose of responding to your inquiry or bug report. We never sell, lease, or share contact information with advertising brokers.',
        s4Title: '4. Policy Updates',
        s4Body:
          'We may periodically update this policy to reflect new local-first utilities or technical compliance requirements. Any modifications will be published clearly on this page.',
      },
      terms: {
        tag: 'Legal Agreement',
        heading: 'Terms of Service',
        s1Title: '1. Acceptance of Terms',
        s1Body:
          'By accessing and using Hastle Free (“we”, “us”, or “our”), you agree to comply with and be bound by these Terms of Service. If you disagree with any part of these terms, please discontinue using the platform.',
        s2Title: '2. Permitted Use & User Responsibility',
        s2Body1:
          'You may freely use our online utilities for personal, educational, commercial, and professional tasks. You agree to use these tools only for lawful purposes. You retain full ownership and copyright of any images, graphics, and text processed using our services.',
        s2Body2:
          'Specifically regarding the Watermark Remover tool, you agree to only modify images that you own or have received explicit legal permission from the copyright owner to alter.',
        s3Title: '3. Disclaimer of Warranties',
        s3Body:
          'All tools, calculators, conversions, and algorithms are provided on an “as is” and “as available” basis without warranties of any kind, either express or implied. While we strive for rigorous mathematical and computational accuracy, we do not guarantee that the services will be error-free or uninterrupted.',
        s4Title: '4. Limitation of Liability',
        s4Body:
          'Under no circumstances shall Hastle Free or its developers be held liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our tools, including financial or business decisions made based on calculator outputs.',
        s5Title: '5. Changes to Terms',
        s5Body:
          'We reserve the right to update or modify these Terms of Service at any time without prior notice.',
      },
      cookies: {
        tag: 'Cookie Policy',
        heading: 'Cookie & Storage Policy',
        s1Title: '1. What Are Cookies?',
        s1Body:
          'Cookies are small text files placed on your device by websites to preserve session state or analyze traffic patterns.',
        s2Title: '2. How Hastle Free Uses Storage',
        s2Body:
          'Hastle Free intentionally avoids third-party tracking cookies for its core tool operations. We strictly use client-side browser localStorage for essential user preferences:',
        s2Items: [
          {
            label: 'Theme Preference:',
            keyName: 'hastlefree_theme',
            desc: 'Storing whether you prefer light or dark mode. This data is completely anonymous and never leaves your browser.',
          },
          {
            label: 'Language Preference:',
            keyName: 'hastlefree_language',
            desc: 'Remembering your selected interface language (English or Spanish) locally.',
          },
          {
            label: 'Recently Used Tools:',
            keyName: 'hastlefree_recent_tools',
            desc: 'Keeping quick shortcuts to the last 3 tools accessed on your device.',
          },
        ],
        s3Title: '3. Managing Local Storage & Cookies',
        s3Body:
          'You can inspect or delete these keys anytime in your browser Developer Tools (Application > Local Storage) or through standard browser cookie cleanup settings.',
      },
      disclaimer: {
        tag: 'Transparency',
        heading: 'Platform Disclaimers',
        s1Title: '1. General Informational Use Only',
        s1Body:
          'The tools, calculators, conversions, and algorithms provided on Hastle Free are intended solely for educational, personal, and general informational purposes.',
        s2Title: '2. Financial & Business Calculators',
        s2Body:
          'Our calculators (including Percentage, Discount, and Profit Margin calculators) provide mathematical approximations based on user-supplied numbers. They do not constitute formal certified accounting, tax, or legal financial advice. You should verify all numbers with a licensed tax professional or certified financial advisor prior to executing consequential transactions.',
        s3Title: '3. Image Editing & Inpainting Output',
        s3Body:
          'Our image utilities operate purely client-side on local hardware. The Watermark Remover uses boundary sampling and pixel diffusion. Because raster reconstruction cannot recover physical background data that was never captured, results may exhibit soft blurring or subtle textural blending when applied over intricate geometric patterns or foreground faces. We make no representations that edited images will appear pristine or undetectable.',
      },
    },
    seo: {
      homeTitle: 'Hastle Free — Powerful Tools. Zero Hassle.',
      homeDesc:
        'Fast, private, free online tools for image compression, resizing, text processing, and everyday digital calculations.',
      allToolsTitle: 'All Online Tools Directory — Hastle Free',
      allToolsDesc:
        'Complete directory of 16 free, private online tools for image optimization, text editing, and mathematics.',
      categoriesTitle: 'Tool Categories — Hastle Free',
      categoriesDesc:
        'Explore online utility categories for image retouching, text processing, calculators, and upcoming developer utilities.',
      categoryDetailTitle: (catName) => `${catName} — Hastle Free`,
      categoryDetailDesc: (catName) => `Browse free online utilities in the ${catName} category on Hastle Free.`,
      aboutTitle: 'About Us — Hastle Free',
      aboutDesc: 'Learn about Hastle Free and our zero-upload, client-side privacy architecture.',
      contactTitle: 'Contact Support & Feedback — Hastle Free',
      contactDesc: 'Contact the Hastle Free engineering team for tool requests, feedback, and support inquiries.',
      faqTitle: 'Frequently Asked Questions — Hastle Free',
      faqDesc: 'Common questions about supported formats, client-side privacy guarantees, and usage limits.',
      privacyTitle: 'Privacy Policy — Hastle Free',
      privacyDesc: 'Read our transparent privacy policy detailing our zero-server-upload technical architecture.',
      termsTitle: 'Terms of Service — Hastle Free',
      cookiesTitle: 'Cookie Policy — Hastle Free',
      disclaimerTitle: 'Platform Disclaimers — Hastle Free',
      searchTitle: (query) => (query ? `Search: ${query} — Hastle Free` : 'Search Online Tools — Hastle Free'),
      notFoundTitle: '404 Page Not Found — Hastle Free',
      toolTitleSuffix: 'Free Online Tool | Hastle Free',
    },
    toolUI: {
      wordCounter: {
        words: 'Words',
        charsWithSpaces: 'Characters (with spaces)',
        charsWithoutSpaces: 'Characters (no spaces)',
        sentencesParagraphs: 'Sentences / Paragraphs',
        instruction: 'Type or paste your content below for live analysis',
        insertSample: 'Insert sample text',
        placeholder: 'Start typing or paste text here (Ctrl+V)...',
        copyText: 'Copy Text',
        clear: 'Clear',
        topKeywords: 'Top Keywords Density',
        toastCopied: 'Text copied to clipboard',
        toastCleared: 'Text cleared',
        toastSampleLoaded: 'Sample text loaded',
      },
      percentageCalculator: {
        modeOf: 'What is X% of Y?',
        modeIsWhat: 'X is what % of Y?',
        modeChange: 'Percentage Change (% Increase/Decrease)',
        pctLabel: 'Percentage (X%)',
        totalLabel: 'Total Amount (Y)',
        partLabel: 'Part Value (X)',
        wholeLabel: 'Whole Value (Y)',
        fromLabel: 'Initial Value (From)',
        toLabel: 'Final Value (To)',
        resultLabel: 'Calculated Result',
        formulaLabel: 'Formula Breakdown',
        copyResult: 'Copy Result',
        toastCopied: 'Result copied to clipboard',
        increaseLabel: 'Increase',
        decreaseLabel: 'Decrease',
        noChangeLabel: 'No change',
      },
      imageCompressor: {
        uploadTitle: 'Drop an image here or click to upload',
        uploadSubtitle: 'Supports JPG, PNG, and WebP · 100% private in-browser compression',
        selectFileBtn: 'Select Image',
        qualityLabel: 'Compression Quality',
        outputFormat: 'Output Format',
        viewCompressed: 'Compressed Preview',
        viewSplit: 'Before / After Split',
        originalSize: 'Original Size',
        compressedSize: 'Compressed Size',
        savedLabel: 'Space Saved',
        downloadBtn: 'Download Compressed Image',
        resetBtn: 'Compress Another',
        processing: 'Optimizing image...',
        toastLoaded: 'Image loaded and optimized successfully',
        toastDownloaded: 'Compressed image downloaded',
      },
    },
  },
  es: {
    langName: 'Español',
    nav: {
      allTools: 'Herramientas',
      categories: 'Categorías',
      about: 'Acerca de',
      faq: 'Preguntas',
      contact: 'Contacto',
      searchTools: 'Buscar herramientas',
      openSearchLabel: 'Abrir diálogo de búsqueda',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      toggleMobileMenu: 'Alternar menú móvil',
      browseCategories: 'Explorar categorías',
      languageLabel: 'Seleccionar idioma',
      switchToEnglish: 'Cambiar idioma a inglés',
      switchToSpanish: 'Cambiar idioma a español',
    },
    footer: {
      description:
        'Plataforma de utilidades en línea rápida, confiable y gratuita. Procesamos archivos directamente en tu navegador con HTML5 y APIs Web — cero subidas a servidores, sin cuentas y sin complicaciones.',
      privacyGuaranteed: 'Privacidad 100% en el navegador garantizada',
      categoriesHeading: 'Categorías',
      popularToolsHeading: 'Herramientas Populares',
      companyLegalHeading: 'Empresa y Legal',
      viewAllTools: 'Ver las 16 herramientas →',
      aboutUs: 'Sobre nosotros',
      contact: 'Contacto',
      faq: 'Preguntas frecuentes',
      privacyPolicy: 'Política de privacidad',
      termsOfService: 'Términos de servicio',
      cookiePolicy: 'Política de cookies',
      disclaimer: 'Descargo de responsabilidad',
      copyrightSuffix: 'Hastle Free. Diseñado para ofrecer privacidad, rapidez y simplicidad.',
      zeroLogPrivacy: 'Privacidad sin registros',
      standardDisclaimer: 'Aviso estándar',
      noCookiesForCore: 'Sin cookies para herramientas',
    },
    searchModal: {
      placeholder: 'Buscar herramientas (ej. comprimir imagen, porcentaje, contador)...',
      clearInputLabel: 'Limpiar búsqueda',
      searchResultsCount: (count) => `Resultados de búsqueda (${count})`,
      popularToolsHeading: 'Herramientas Populares',
      noToolsFound: (query) => `No se encontraron herramientas para “${query}”`,
      noToolsHint: 'Prueba con palabras clave como “comprimir”, “contador” o “margen”.',
      toNavigate: 'para navegar',
      toSelect: 'para seleccionar',
      clientSideTag: '100% Gratis · En el navegador',
    },
    home: {
      trustBanner: 'Rápido · Privado · Utilidades en línea 100% gratuitas',
      heroHeadline: 'Todo lo que necesitas. Un solo lugar sin complicaciones.',
      heroSubtitle:
        'Comprime imágenes, convierte archivos, limpia texto y resuelve tareas diarias con potentes herramientas gratuitas en línea.',
      searchPlaceholder: 'Busca entre 16+ herramientas gratis (ej. comprimir imagen, porcentaje, palabras)...',
      searchButton: 'Buscar',
      popularShortcutsLabel: 'Accesos populares:',
      trustPrivacy: 'Privacidad 100% en el navegador',
      trustSpeed: 'Procesamiento local instantáneo',
      trustNoAccounts: 'No requiere cuenta',
      recentlyUsedTitle: 'Usadas recientemente',
      recentlyUsedSubtitleSingle: 'Acceso rápido a la última utilidad usada en este dispositivo.',
      recentlyUsedSubtitleMulti: (count) => `Acceso rápido a las últimas ${count} utilidades usadas en este dispositivo.`,
      clearHistory: 'Borrar historial',
      clearHistoryTitle: 'Borrar historial de uso reciente',
      resumeTool: 'Reanudar herramienta',
      popularTitle: 'Herramientas Populares Destacadas',
      popularSubtitle: 'Las utilidades cotidianas preferidas por estudiantes, creadores y freelancers.',
      exploreAllTools: 'Explorar las 16 herramientas',
      openTool: 'Abrir herramienta',
      imageToolsTitle: 'Herramientas de Imagen',
      imageToolsSubtitle: 'Optimiza, redimensiona, recorta y convierte imágenes localmente sin subirlas a la nube.',
      textToolsTitle: 'Herramientas de Texto',
      textToolsSubtitle: 'Analiza tiempos de lectura, controla límites sociales y limpia espacios innecesarios.',
      calculatorsTitle: 'Calculadoras',
      calculatorsSubtitle: 'Cálculos instantáneos de matemáticas, finanzas y edad con fórmulas transparentes.',
      viewCategory: 'Ver categoría →',
      whyTitle: '¿Por qué elegir Hastle Free?',
      whySubtitle:
        'Construido desde cero para priorizar velocidad real, privacidad total y cero fricciones innecesarias.',
      whyCards: [
        {
          title: 'Privacidad 100% local',
          description:
            'Tus archivos y fotos nunca tocan un servidor remoto. Todo se procesa en la memoria de tu navegador usando HTML5 Canvas y JavaScript nativo.',
        },
        {
          title: 'Velocidad ultrarrápida',
          description:
            'Sin subir gigabytes por conexiones lentas ni esperar en colas de servidores. El procesamiento ocurre al instante en el hardware de tu dispositivo.',
        },
        {
          title: 'Sin cuentas ni spam',
          description:
            'Nunca te pedimos tu correo, contraseñas ni tarjeta de crédito. Abre la herramienta, completa tu tarea en segundos y sigue con tu día.',
        },
      ],
      howTitle: 'Cómo funciona',
      howSubtitle: 'Tres simples pasos para completar tus tareas digitales diarias.',
      howSteps: [
        {
          title: 'Elige una herramienta',
          description:
            'Explora nuestro directorio de 16 utilidades gratuitas de imagen, texto y cálculo o busca directamente por tarea.',
        },
        {
          title: 'Ingresa tus datos',
          description:
            'Suelta tu imagen, pega tu texto o introduce números. Ajusta la calidad, formatos o parámetros en tiempo real.',
        },
        {
          title: 'Descarga o copia',
          description:
            'Descarga el gráfico optimizado o copia los cálculos con un solo clic. Sin complicaciones.',
        },
      ],
      faqTitle: 'Preguntas Frecuentes',
      faqSubtitle: 'Respuestas a dudas comunes sobre privacidad, rendimiento y formatos compatibles.',
      faqs: [
        {
          q: '¿Las herramientas de Hastle Free son realmente gratuitas?',
          a: 'Sí, 100% gratis. Cada herramienta está disponible de inmediato sin muros de pago, suscripciones ni tarjetas de crédito.',
        },
        {
          q: '¿Suben mis imágenes o archivos privados a algún servidor?',
          a: 'No. Hastle Free funciona bajo una arquitectura estrictamente local en el cliente. La compresión, recorte, conversión y cálculos se ejecutan en tu navegador mediante HTML5 Canvas y APIs Web. Tus archivos nunca salen de tu dispositivo.',
        },
        {
          q: '¿Necesito crear una cuenta o iniciar sesión?',
          a: 'No se requieren cuentas, registros ni contraseñas. Abres la herramienta, haces tu trabajo y descargas el resultado al instante.',
        },
        {
          q: '¿Qué navegadores y dispositivos son compatibles?',
          a: 'Hastle Free es totalmente adaptable y está probado en teléfonos móviles, tabletas y computadoras con Chrome, Safari, Firefox y Edge.',
        },
        {
          q: '¿Cómo funciona el Eliminador de Marcas de Agua?',
          a: 'Nuestra herramienta aplica restauración sensible a bordes y difusión de Laplace multipaso directamente en tu navegador, muestreando el fondo circundante para rellenar el área marcada. Funciona mejor en fondos uniformes, degradados o texturas suaves.',
        },
      ],
    },
    allTools: {
      directoryTag: 'Directorio de la Plataforma',
      heading: (count) => `Todas las Herramientas en Línea (${count})`,
      subtitle:
        'Explora nuestra colección completa de utilidades rápidas y privadas en tu navegador. 100% gratis y sin registro.',
      tabAll: (count) => `Todas (${count})`,
      tabImage: 'Imágenes (6)',
      tabText: 'Texto (5)',
      tabCalculators: 'Calculadoras (5)',
      filterPlaceholder: 'Filtrar por palabra clave...',
      noMatchesTitle: 'Ninguna herramienta coincide con tu filtro.',
      noMatchesSubtitle: 'Intenta limpiar la búsqueda o seleccionar “Todas”.',
      resetFilters: 'Restablecer filtros',
      openTool: 'Abrir herramienta',
    },
    categoriesPage: {
      taxonomyTag: 'Explorar Taxonomía',
      heading: 'Categorías de Herramientas',
      subtitle: 'Categorías organizadas de retoque digital de imágenes, edición de texto y calculadoras de precisión.',
      roadmapBadge: 'Próximamente',
      activeToolsCount: (count) => `${count} herramientas activas`,
      viewRoadmap: 'Ver hoja de ruta y notas',
      exploreCategory: 'Explorar herramientas',
    },
    categoryDetail: {
      home: 'Inicio',
      categories: 'Categorías',
      defaultCategoryName: 'Categoría',
      defaultCategoryTools: 'Herramientas de Categoría',
      roadmapNotice: 'Aviso de Hoja de Ruta y Transparencia Técnica',
      roadmapHeading: (categoryName) => `${categoryName} está en desarrollo local activo`,
      roadmapBody:
        'Para cumplir nuestra promesa de privacidad 100% sin subidas ni costos, estamos compilando librerías WebAssembly locales para PDF y desarrolladores. En lugar de mostrar maquetas falsas en la nube, etiquetamos con transparencia estas utilidades como próximas en nuestra hoja de ruta.',
      upcomingToolsHeading: 'Próximas herramientas planificadas para esta categoría:',
      plannedBadge: 'Planificada',
      browseLiveTools: 'Explorar herramientas activas (16 disponibles)',
      openTool: 'Abrir herramienta',
    },
    toolLayout: {
      home: 'Inicio',
      clientSidePrivacy: 'Privacidad 100% en el navegador',
      howToUse: (toolName) => `Cómo usar ${toolName}`,
      commonUseCases: 'Casos de uso comunes',
      specsHeading: 'Especificaciones y Arquitectura de Privacidad',
      supportedFormats: 'Formatos compatibles:',
      faqHeading: 'Preguntas Frecuentes',
      relatedTools: 'Herramientas Relacionadas',
      openTool: 'Abrir herramienta',
      maintenance: 'Herramienta en mantenimiento',
    },
    toolRating: {
      heading: (toolName) => `Califica ${toolName}`,
      subtitle: '¿Qué tal funcionó esta herramienta para tu tarea? Tu opinión nos ayuda a priorizar mejoras.',
      ratePrompt: 'Selecciona una calificación (1 a 5 estrellas)',
      labels: ['Deficiente', 'Regular', 'Buena', 'Muy buena', 'Excelente'],
      starAriaLabel: (star, label) => `Calificar con ${star} de 5 estrellas (${label})`,
      yourRating: (rating) => `Tu calificación: ${rating}/5`,
      averageOutOfFive: 'de 5',
      ratingCount: (count) => (count === 1 ? '1 calificación' : `${count} calificaciones`),
      noRatingsYet: 'Sin calificaciones aún · Sé el primero en calificar',
      commentLabel: 'Nota opcional sobre el rendimiento',
      commentPlaceholder: 'Cuéntanos qué funcionó bien o qué podría mejorar (opcional)...',
      submitCommentBtn: 'Guardar comentario',
      updateRatingHint: 'Haz clic en otra estrella en cualquier momento para actualizar tu voto.',
      toastSubmitted: (rating) => `¡Gracias! Guardamos tu calificación de ${rating} estrellas.`,
      toastCommentSaved: 'Nota de opinión guardada. ¡Gracias!',
      toastError: 'No se pudo sincronizar con el servidor. Se guardó localmente.',
      loading: 'Cargando calificaciones...',
    },
    aboutPage: {
      tag: 'Nuestro Propósito y Principios',
      heading: 'Sobre Hastle Free',
      subtitle:
        'Creemos que las utilidades cotidianas en línea deben ser rápidas, totalmente privadas y libres de fricciones molestas.',
      problemTitle: 'El problema con los sitios de herramientas actuales',
      problemP1:
        'La mayoría de los sitios de conversión y compresión se han vuelto casi imposibles de usar. Obligan a los visitantes a lidiar con ventanas emergentes, botones engañosos, registros obligatorios, cookies invasivas y colas de carga que envían archivos personales a servidores desconocidos.',
      problemP2Prefix: 'En Hastle Free nos hicimos una pregunta sencilla:',
      problemP2Highlight:
        '¿Por qué enviar fotos y textos privados por internet cuando los navegadores modernos tienen potencia suficiente para procesarlos directamente?',
      pillarsTitle: 'Pilares de Nuestra Arquitectura',
      pillars: [
        {
          title: 'Primero en el cliente',
          description:
            'Toda la compresión, recorte, redimensionado y cálculos se ejecutan en la memoria de tu navegador mediante HTML5 Canvas y JavaScript nativo.',
        },
        {
          title: 'Sin cuentas requeridas',
          description:
            'Sin registros, sin contraseñas que recordar ni recopilación de correos. Entras, completas tu tarea y sigues adelante sin trabas.',
        },
        {
          title: 'Transparencia honesta',
          description:
            'Explicamos con claridad capacidades y limitaciones reales. Por ejemplo, nuestro eliminador de marcas de agua detalla sus límites de restauración en lugar de prometer magia imposible.',
        },
      ],
      audienceTitle: 'Para quién construimos',
      audiences: [
        {
          role: 'Estudiantes y docentes:',
          description: 'Conteo de palabras, límites de caracteres, tiempos de lectura y fórmulas porcentuales.',
        },
        {
          role: 'Freelancers y creadores:',
          description: 'Compresión rápida de imágenes, conversión a WebP y verificación de longitud para redes sociales.',
        },
        {
          role: 'Pequeñas empresas:',
          description: 'Márgenes de ganancia, recargos minoristas, descuentos e impuestos de venta.',
        },
      ],
      exploreCta: 'Explorar las 16 herramientas',
      feedbackCta: 'Envíanos tus comentarios →',
    },
    contactPage: {
      tag: 'Ponte en contacto',
      heading: 'Soporte y Comentarios',
      subtitle: '¿Tienes una idea para una nueva herramienta o encontraste algún error? Cuéntaselo a nuestro equipo.',
      successTitle: '¡Gracias! Hemos recibido tu mensaje.',
      successBody:
        'Agradecemos mucho tus comentarios y sugerencias. Nuestro equipo revisa cada envío para mejorar continuamente nuestras utilidades gratuitas.',
      sendAnother: 'Enviar otro mensaje',
      nameLabel: 'Tu nombre completo',
      namePlaceholder: 'ej. Sofía Martínez',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'sofia@ejemplo.com',
      subjectLabel: 'Asunto (Opcional)',
      subjectPlaceholder: 'ej. Sugerencia para el Compresor de Imágenes...',
      messageLabel: 'Tu mensaje',
      messagePlaceholder: 'Escribe aquí tus comentarios, reporte de errores o sugerencias...',
      submitIdle: 'Enviar mensaje',
      submitLoading: 'Enviando mensaje...',
      errName: 'Por favor ingresa tu nombre.',
      errEmail: 'Por favor ingresa un correo electrónico válido.',
      errMessageLength: 'El mensaje debe tener al menos 10 caracteres.',
      toastSuccess: 'Mensaje enviado correctamente',
      toastFallback: '¡Gracias por tus comentarios! Mensaje recibido.',
    },
    faqPage: {
      tag: 'Centro de Ayuda',
      heading: 'Preguntas Frecuentes',
      subtitle: 'Todo lo que necesitas saber sobre nuestras herramientas privadas, rendimiento y formatos compatibles.',
      bannerTitle: '¿Aún tienes dudas o necesitas ayuda?',
      bannerSubtitle: 'Nuestro equipo de ingeniería estará encantado de ayudarte. Escríbenos cuando quieras.',
      contactSupport: 'Contactar soporte',
      faqs: [
        {
          category: 'Privacidad y Archivos',
          q: '¿Suben o almacenan mis archivos en un servidor?',
          a: 'Nunca. Hastle Free utiliza APIs modernas de HTML5 (como Canvas, Blob y FileReader) para ejecutar todo el procesamiento directamente en tu navegador. Tus imágenes y documentos jamás salen de tu dispositivo.',
        },
        {
          category: 'Privacidad y Archivos',
          q: '¿Qué tamaño de imagen puedo comprimir o redimensionar?',
          a: 'Dado que el proceso ocurre en la memoria de tu navegador, solo está limitado por la RAM de tu dispositivo. Por lo general, imágenes de hasta 50 MB y 8000×8000 píxeles se procesan con fluidez.',
        },
        {
          category: 'Costos y Cuentas',
          q: '¿Hastle Free es realmente 100% gratis?',
          a: 'Sí. Las 16 herramientas están disponibles para todos sin tarifas, suscripciones, límites mensuales ni periodos de prueba.',
        },
        {
          category: 'Costos y Cuentas',
          q: '¿Por qué no piden iniciar sesión ni registrarse?',
          a: 'Construimos Hastle Free bajo el principio de cero complicaciones. Las herramientas en línea no deberían exigir tu correo electrónico ni una contraseña nueva para comprimir una foto.',
        },
        {
          category: 'Herramientas y Capacidades',
          q: '¿Convertir JPG a PNG hace que mi imagen se vea más nítida?',
          a: 'No. Convertir un JPG con pérdida a PNG conserva los datos visuales actuales sin degradación adicional al editar, pero no puede recuperar detalles perdidos en la compresión JPEG original.',
        },
        {
          category: 'Herramientas y Capacidades',
          q: '¿Cómo funciona el Eliminador de Marcas de Agua?',
          a: 'Utiliza reconstrucción sensible a bordes y difusión de Laplace multipaso. Muestrea texturas adyacentes del fondo para difuminar marcas no deseadas. Funciona mejor en fondos uniformes o degradados como cielos o agua.',
        },
        {
          category: 'Herramientas y Capacidades',
          q: '¿Cuándo estarán disponibles las herramientas PDF y de Desarrollo?',
          a: 'Estamos desarrollando soluciones locales con WebAssembly para unir PDF y formatear JSON. Consulta nuestra página de Categorías para ver la hoja de ruta.',
        },
      ],
    },
    searchPage: {
      heading: 'Buscar Herramientas',
      placeholder: 'Buscar por nombre, tarea o palabra clave (ej. comprimir, webp, palabras, margen)...',
      searchResultsCount: (count) => `Resultados de búsqueda (${count})`,
      noToolsFound: (query) => `No se encontraron herramientas para “${query}”`,
      noToolsHint: 'Prueba buscando términos generales como “imagen”, “texto” o “calculadora”.',
      popularHeading: 'Herramientas Populares Recomendadas',
      openTool: 'Abrir herramienta',
    },
    notFoundPage: {
      heading: 'Página no encontrada',
      subtitle:
        'Es posible que la herramienta o página que buscas haya sido movida o no exista. Prueba buscando en nuestro directorio.',
      returnHome: 'Volver al inicio',
      searchTools: 'Buscar herramientas',
      jumpHeading: 'O ve directamente a una herramienta popular:',
    },
    legal: {
      lastUpdated: 'Última actualización: Octubre de 2026',
      privacy: {
        tag: 'Privacidad Primero',
        heading: 'Política de Privacidad',
        updatedLine: 'Última actualización: Octubre de 2026 · Estándares transparentes de privacidad local',
        guaranteeLabel: 'Garantía Central de Privacidad:',
        guaranteeText:
          'Hastle Free funciona bajo un modelo de ejecución en el lado del cliente. Cuando comprimes una imagen, conviertes archivos, cuentas palabras o realizas cálculos, todo ocurre en la memoria de tu navegador. Tus archivos e información nunca se suben a nuestros servidores.',
        s1Title: '1. Información que NO recopilamos',
        s1Items: [
          'No subimos ni almacenamos tus archivos de imagen (JPG, PNG, WebP).',
          'No registramos ni guardamos el texto pegado en nuestros contadores o conversores.',
          'No almacenamos fechas de nacimiento ni cifras ingresadas en las calculadoras.',
          'No solicitamos registro de cuentas, nombres de usuario ni contraseñas.',
        ],
        s2Title: '2. Procesamiento Técnico en tu Navegador',
        s2Body:
          'Nuestras utilidades emplean estándares HTML5 modernos, incluyendo HTMLCanvasElement, FileReader y Blob API. Al seleccionar una foto, tu navegador lee el archivo localmente, procesa los píxeles en memoria y genera la descarga directa en tu equipo.',
        s3Title: '3. Consultas de Contacto y Datos Voluntarios',
        s3Body:
          'Si envías voluntariamente un mensaje desde la página de Contacto, solo recibimos los datos que proporcionas explícitamente (nombre, correo y mensaje) con el único fin de responder tu consulta. Nunca vendemos ni compartimos datos con terceros.',
        s4Title: '4. Actualizaciones de la Política',
        s4Body:
          'Podemos actualizar esta política ocasionalmente para reflejar nuevas utilidades locales o requisitos técnicos. Cualquier cambio se publicará claramente en esta página.',
      },
      terms: {
        tag: 'Acuerdo Legal',
        heading: 'Términos de Servicio',
        s1Title: '1. Aceptación de los Términos',
        s1Body:
          'Al acceder y usar Hastle Free (“nosotros” o “nuestro”), aceptas cumplir con estos Términos de Servicio. Si no estás de acuerdo con alguna parte, por favor deja de utilizar la plataforma.',
        s2Title: '2. Uso Permitido y Responsabilidad del Usuario',
        s2Body1:
          'Puedes usar libremente nuestras herramientas en línea para fines personales, educativos, comerciales o profesionales, siempre de manera lícita. Conservas la propiedad y derechos de autor de todos tus archivos y textos procesados.',
        s2Body2:
          'En particular, respecto al Eliminador de Marcas de Agua, aceptas modificar únicamente imágenes de tu propiedad o aquellas para las cuales tengas autorización legal explícita.',
        s3Title: '3. Exclusión de Garantías',
        s3Body:
          'Todas las herramientas, calculadoras y conversiones se proporcionan “tal cual” y “según disponibilidad” sin garantías de ningún tipo. Aunque nos esforzamos por la máxima precisión matemática, no garantizamos un servicio libre de errores o interrupciones.',
        s4Title: '4. Limitación de Responsabilidad',
        s4Body:
          'En ningún caso Hastle Free ni sus desarrolladores serán responsables por daños directos, indirectos, incidentales o consecuentes derivados del uso de las herramientas o decisiones financieras basadas en las calculadoras.',
        s5Title: '5. Cambios en los Términos',
        s5Body: 'Nos reservamos el derecho de modificar estos Términos de Servicio en cualquier momento sin previo aviso.',
      },
      cookies: {
        tag: 'Política de Cookies',
        heading: 'Política de Cookies y Almacenamiento',
        s1Title: '1. ¿Qué son las cookies?',
        s1Body:
          'Las cookies son pequeños archivos de texto que los sitios web guardan en tu dispositivo para conservar el estado de la sesión o preferencias.',
        s2Title: '2. Cómo usa el almacenamiento Hastle Free',
        s2Body:
          'Hastle Free evita deliberadamente las cookies de rastreo de terceros. Utilizamos únicamente almacenamiento local del navegador (localStorage) para preferencias esenciales:',
        s2Items: [
          {
            label: 'Preferencia de Tema:',
            keyName: 'hastlefree_theme',
            desc: 'Guarda si prefieres el modo claro u oscuro de forma anónima y local.',
          },
          {
            label: 'Preferencia de Idioma:',
            keyName: 'hastlefree_language',
            desc: 'Recuerda el idioma seleccionado en la interfaz (Inglés o Español) en tu navegador.',
          },
          {
            label: 'Herramientas Recientes:',
            keyName: 'hastlefree_recent_tools',
            desc: 'Mantiene accesos rápidos a las últimas 3 herramientas utilizadas en tu dispositivo.',
          },
        ],
        s3Title: '3. Gestión del Almacenamiento Local',
        s3Body:
          'Puedes inspeccionar o eliminar estas claves en cualquier momento desde las herramientas de desarrollo de tu navegador o la configuración de limpieza.',
      },
      disclaimer: {
        tag: 'Transparencia',
        heading: 'Descargo de Responsabilidad',
        s1Title: '1. Uso Informativo General',
        s1Body:
          'Las herramientas, calculadoras, conversiones y algoritmos de Hastle Free están destinados únicamente a fines educativos, personales e informativos.',
        s2Title: '2. Calculadoras Financieras y Comerciales',
        s2Body:
          'Nuestras calculadoras (Porcentaje, Descuento y Margen de Ganancia) ofrecen estimaciones matemáticas basadas en tus datos. No constituyen asesoría contable, fiscal ni financiera certificada.',
        s3Title: '3. Edición de Imágenes y Restauración',
        s3Body:
          'Nuestras utilidades de imagen operan localmente en tu equipo. El Eliminador de Marcas de Agua usa muestreo de bordes y difusión de píxeles; en patrones geométricos complejos o rostros puede notarse un ligero suavizado.',
      },
    },
    seo: {
      homeTitle: 'Hastle Free — Herramientas Potentes. Cero Complicaciones.',
      homeDesc:
        'Herramientas en línea rápidas, privadas y gratuitas para comprimir imágenes, redimensionar fotos, editar texto y calcular.',
      allToolsTitle: 'Directorio de Herramientas — Hastle Free',
      allToolsDesc:
        'Directorio completo de 16 herramientas en línea gratuitas y privadas para optimización de imágenes, texto y matemáticas.',
      categoriesTitle: 'Categorías de Herramientas — Hastle Free',
      categoriesDesc:
        'Explora categorías de utilidades para retoque de imagen, procesamiento de texto, calculadoras y próximas herramientas.',
      categoryDetailTitle: (catName) => `${catName} — Hastle Free`,
      categoryDetailDesc: (catName) => `Explora utilidades en línea gratuitas en la categoría ${catName} de Hastle Free.`,
      aboutTitle: 'Sobre Nosotros — Hastle Free',
      aboutDesc: 'Conoce Hastle Free y nuestra arquitectura de privacidad local sin subidas al servidor.',
      contactTitle: 'Soporte y Comentarios — Hastle Free',
      contactDesc: 'Contacta al equipo de Hastle Free para sugerencias de herramientas, comentarios y soporte.',
      faqTitle: 'Preguntas Frecuentes — Hastle Free',
      faqDesc: 'Dudas comunes sobre formatos compatibles, privacidad en el navegador y límites de uso.',
      privacyTitle: 'Política de Privacidad — Hastle Free',
      privacyDesc: 'Lee nuestra política de privacidad transparente sobre nuestro procesamiento local sin servidores.',
      termsTitle: 'Términos de Servicio — Hastle Free',
      cookiesTitle: 'Política de Cookies — Hastle Free',
      disclaimerTitle: 'Descargo de Responsabilidad — Hastle Free',
      searchTitle: (query) => (query ? `Buscar: ${query} — Hastle Free` : 'Buscar Herramientas — Hastle Free'),
      notFoundTitle: '404 Página no encontrada — Hastle Free',
      toolTitleSuffix: 'Herramienta Gratuita | Hastle Free',
    },
    toolUI: {
      wordCounter: {
        words: 'Palabras',
        charsWithSpaces: 'Caracteres (con espacios)',
        charsWithoutSpaces: 'Caracteres (sin espacios)',
        sentencesParagraphs: 'Oraciones / Párrafos',
        instruction: 'Escribe o pega tu contenido abajo para analizarlo en vivo',
        insertSample: 'Insertar texto de ejemplo',
        placeholder: 'Empieza a escribir o pega texto aquí (Ctrl+V)...',
        copyText: 'Copiar texto',
        clear: 'Limpiar',
        topKeywords: 'Densidad de palabras clave principales',
        toastCopied: 'Texto copiado al portapapeles',
        toastCleared: 'Texto borrado',
        toastSampleLoaded: 'Texto de ejemplo cargado',
      },
      percentageCalculator: {
        modeOf: '¿Cuánto es el X% de Y?',
        modeIsWhat: '¿X qué porcentaje es de Y?',
        modeChange: 'Cambio porcentual (% Aumento/Disminución)',
        pctLabel: 'Porcentaje (X%)',
        totalLabel: 'Cantidad total (Y)',
        partLabel: 'Valor parcial (X)',
        wholeLabel: 'Valor total (Y)',
        fromLabel: 'Valor inicial (Desde)',
        toLabel: 'Valor final (Hasta)',
        resultLabel: 'Resultado calculado',
        formulaLabel: 'Desglose de fórmula',
        copyResult: 'Copiar resultado',
        toastCopied: 'Resultado copiado al portapapeles',
        increaseLabel: 'Aumento',
        decreaseLabel: 'Disminución',
        noChangeLabel: 'Sin cambio',
      },
      imageCompressor: {
        uploadTitle: 'Suelta una imagen aquí o haz clic para subir',
        uploadSubtitle: 'Compatible con JPG, PNG y WebP · Compresión privada 100% en tu navegador',
        selectFileBtn: 'Seleccionar imagen',
        qualityLabel: 'Calidad de compresión',
        outputFormat: 'Formato de salida',
        viewCompressed: 'Vista comprimida',
        viewSplit: 'Comparar Antes / Después',
        originalSize: 'Tamaño original',
        compressedSize: 'Tamaño comprimido',
        savedLabel: 'Espacio ahorrado',
        downloadBtn: 'Descargar imagen comprimida',
        resetBtn: 'Comprimir otra',
        processing: 'Optimizando imagen...',
        toastLoaded: 'Imagen cargada y optimizada correctamente',
        toastDownloaded: 'Imagen comprimida descargada',
      },
    },
  },
};
