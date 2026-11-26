import { ToolItem, CategoryInfo, ToolCategory } from '../../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'image',
    name: 'Image Tools',
    slug: 'image-tools',
    description: 'Compress, resize, convert, crop, and retouch images directly in your browser with zero server uploads.',
    icon: 'ImageIcon',
    toolCount: 6,
  },
  {
    id: 'text',
    name: 'Text Tools',
    slug: 'text-tools',
    description: 'Count words, format cases, strip excess whitespace, and manipulate text strings in real time.',
    icon: 'FileTextIcon',
    toolCount: 5,
  },
  {
    id: 'calculators',
    name: 'Calculators',
    slug: 'calculators',
    description: 'Instant mathematical, financial, age, and statistical computations with transparent step-by-step formulas.',
    icon: 'CalculatorIcon',
    toolCount: 5,
  },
  {
    id: 'pdf',
    name: 'PDF Tools',
    slug: 'pdf-tools',
    description: 'Upcoming client-side document processing tools including PDF merge, split, and compression.',
    icon: 'FilesIcon',
    toolCount: 0,
  },
  {
    id: 'developer',
    name: 'Developer Tools',
    slug: 'developer-tools',
    description: 'Upcoming productivity utilities for programmers including JSON formatting, Base64, and hash generation.',
    icon: 'CodeIcon',
    toolCount: 0,
  },
];

export const TOOLS: ToolItem[] = [
  // 1. Image Compressor
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    slug: 'image-compressor',
    route: '/tools/image-compressor',
    category: 'image',
    categoryName: 'Image Tools',
    shortDescription: 'Reduce image file size up to 90% while maintaining crisp visual quality.',
    fullDescription: 'Compress JPEG, PNG, and WebP images directly in your browser using hardware-accelerated canvas compression. Compare before-and-after file sizes and visual quality in real time.',
    keywords: ['image compressor', 'compress jpg', 'reduce photo size', 'png compressor', 'shrink image', 'optimize photo'],
    icon: 'Minimize2Icon',
    status: 'active',
    badge: 'Popular',
    supportedFormats: ['JPG', 'JPEG', 'PNG', 'WebP'],
    instructions: [
      { step: 1, title: 'Upload Image', description: 'Drag and drop your image file or browse from your device. Supported formats: JPG, PNG, WebP.' },
      { step: 2, title: 'Adjust Quality', description: 'Use the slider to balance compression ratio with visual fidelity. Select your preferred output format.' },
      { step: 3, title: 'Inspect & Download', description: 'Review the saved bytes and live preview side-by-side, then download your optimized image.' },
    ],
    useCases: [
      { title: 'Website Speed Optimization', description: 'Fast-track page load times by minimizing hero banners and blog illustrations without noticeable degradation.' },
      { title: 'Email Attachments', description: 'Fit high-resolution photos under restrictive 10MB or 25MB email provider attachment limits.' },
      { title: 'Application Portals', description: 'Satisfy strict government or university file upload ceilings (e.g. max 500KB or 1MB) effortlessly.' },
    ],
    faqs: [
      { question: 'Are my images uploaded to any remote server?', answer: 'Never. Hastle Free executes all image processing right in your browser via HTML5 Canvas APIs. Your photos never leave your device.' },
      { question: 'What is the recommended quality percentage?', answer: 'Between 70% and 85% typically delivers a 60–80% file size reduction with virtually indistinguishable visual variance on standard displays.' },
      { question: 'Does compressing a PNG maintain transparency?', answer: 'Yes, if you keep the export format as PNG or WebP, alpha transparency is completely retained.' },
    ],
    technicalNotes: [
      'Client-side HTMLCanvasElement.toBlob() execution',
      'Memory cleanup via URL.revokeObjectURL()',
      'Supports high-DPI displays without resolution downsampling',
    ],
  },

  // 2. Image Resizer
  {
    id: 'image-resizer',
    name: 'Image Resizer',
    slug: 'image-resizer',
    route: '/tools/image-resizer',
    category: 'image',
    categoryName: 'Image Tools',
    shortDescription: 'Resize photos to exact pixel dimensions or presets while preserving aspect ratio.',
    fullDescription: 'Change image dimensions with pixel precision. Lock aspect ratio, select from popular social media & wallpaper presets, or scale by custom percentages.',
    keywords: ['image resizer', 'resize picture', 'change photo dimensions', 'scale image', 'pixel resizer', 'social media sizes'],
    icon: 'Maximize2Icon',
    status: 'active',
    badge: 'Essential',
    supportedFormats: ['JPG', 'PNG', 'WebP', 'GIF (first frame)'],
    instructions: [
      { step: 1, title: 'Select File', description: 'Upload any image from your computer or phone.' },
      { step: 2, title: 'Choose Dimensions', description: 'Enter specific width/height, pick a popular preset (Full HD, Square, Banner), or scale by percentage.' },
      { step: 3, title: 'Export', description: 'Pick your output format and download the freshly resized graphic.' },
    ],
    useCases: [
      { title: 'Social Media Profiles', description: 'Resize avatars and banner headers to 1080x1080, 1200x630, or 1920x1080 specifications.' },
      { title: 'Ecommerce Product Photos', description: 'Standardize catalog thumbnails to consistent dimensions across your entire online store.' },
      { title: 'Document Submissions', description: 'Comply with passport, visa, or job application portal photo dimension guidelines.' },
    ],
    faqs: [
      { question: 'Will resizing distort or stretch my photo?', answer: 'By default, the "Lock Aspect Ratio" toggle is enabled, ensuring proportional scaling with zero distortion.' },
      { question: 'Can I enlarge a small photo?', answer: 'Yes, but be aware that upsizing raster pixels beyond original capture resolution may introduce softness.' },
    ],
  },

  // 3. JPG to PNG Converter
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG Converter',
    slug: 'jpg-to-png',
    route: '/tools/jpg-to-png',
    category: 'image',
    categoryName: 'Image Tools',
    shortDescription: 'Convert lossy JPG images into lossless PNG files with transparent rendering.',
    fullDescription: 'Convert JPG photos to universal PNG format. Ideal for workflow pipelines, software compatibility, and preparing images for lossless editing.',
    keywords: ['jpg to png', 'jpeg to png', 'convert jpg to png', 'image converter', 'png conversion'],
    icon: 'RepeatIcon',
    status: 'active',
    supportedFormats: ['JPG', 'JPEG'],
    instructions: [
      { step: 1, title: 'Upload JPG', description: 'Select or drag your .jpg or .jpeg file into the upload zone.' },
      { step: 2, title: 'Verify Preview', description: 'Check the real-time canvas preview and output specs.' },
      { step: 3, title: 'Download PNG', description: 'Click Download PNG to save the lossless file directly.' },
    ],
    useCases: [
      { title: 'Cross-Platform Compatibility', description: 'Certain legacy design software or graphics tools mandate PNG format files.' },
      { title: 'Layered Graphic Design', description: 'Prepare base photographic layers for further composite editing in Figma or Photoshop.' },
    ],
    faqs: [
      { question: 'Does converting JPG to PNG restore lost image quality?', answer: 'No. While PNG is a lossless format, converting an already compressed JPG will preserve the existing visual data exactly as it is, but cannot artificially rebuild compressed details that were lost during original JPEG encoding.' },
      { question: 'Why does the PNG file sometimes have a larger file size?', answer: 'PNG uses lossless compression algorithms (Deflate/LZ77), which prioritize exact pixel preservation over aggressive compression ratios.' },
    ],
  },

  // 4. WebP Converter
  {
    id: 'webp-converter',
    name: 'WebP Converter',
    slug: 'webp-converter',
    route: '/tools/webp-converter',
    category: 'image',
    categoryName: 'Image Tools',
    shortDescription: 'Convert photos to modern next-gen WebP format for 30%+ smaller file sizes.',
    fullDescription: 'Transform JPEG, PNG, and GIF images into Google-developed WebP format. Achieve superior compression and faster page loads without visual sacrifice.',
    keywords: ['webp converter', 'png to webp', 'jpg to webp', 'convert to webp', 'next gen image format'],
    icon: 'SparklesIcon',
    status: 'active',
    supportedFormats: ['JPG', 'PNG', 'BMP', 'GIF'],
    instructions: [
      { step: 1, title: 'Add Images', description: 'Upload standard JPG, PNG, or BMP graphics.' },
      { step: 2, title: 'Fine-tune Compression', description: 'Set desired WebP compression quality from 10% to 100%.' },
      { step: 3, title: 'Download WebP', description: 'Instantly download your lightweight next-gen graphic.' },
    ],
    useCases: [
      { title: 'Google Core Web Vitals', description: 'Satisfy Lighthouse recommendations to "Serve images in next-gen formats".' },
      { title: 'Mobile App Asset Bundles', description: 'Drastically reduce app download sizes by packing assets in WebP.' },
    ],
    faqs: [
      { question: 'Is WebP universally supported across modern web browsers?', answer: 'Yes! Modern versions of Chrome, Safari, Firefox, Edge, and iOS/Android mobile browsers all feature native WebP decoding.' },
      { question: 'Can WebP handle transparent backgrounds?', answer: 'Yes, WebP supports full 8-bit alpha channel transparency just like PNG, but at a fraction of the file size.' },
    ],
  },

  // 5. Image Cropper
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    slug: 'image-cropper',
    route: '/tools/image-cropper',
    category: 'image',
    categoryName: 'Image Tools',
    shortDescription: 'Crop unwanted areas with interactive frame handles and preset aspect ratios.',
    fullDescription: 'Crop photos with precision. Choose from popular aspect ratios (1:1, 4:3, 16:9, 9:16 Story, 3:2) or freeform drag handles to frame your focal subject perfectly.',
    keywords: ['image cropper', 'crop photo', 'cut picture', 'square crop', 'aspect ratio crop', 'photo framing'],
    icon: 'CropIcon',
    status: 'active',
    supportedFormats: ['JPG', 'PNG', 'WebP'],
    instructions: [
      { step: 1, title: 'Load Image', description: 'Drag and drop or select your image from local files.' },
      { step: 2, title: 'Adjust Crop Boundary', description: 'Drag the corner handles or select an aspect ratio preset like 1:1 Square or 16:9 Landscape.' },
      { step: 3, title: 'Export Crop', description: 'Review the live crop preview and download the cropped image.' },
    ],
    useCases: [
      { title: 'Profile Pictures & Avatars', description: 'Frame headshots perfectly into a 1:1 square for social platforms.' },
      { title: 'YouTube Video Thumbnails', description: 'Crop background stills to standard 16:9 landscape aspect ratio.' },
      { title: 'Mobile Wallpaper & Stories', description: 'Adapt wide photos into 9:16 vertical orientation for Instagram Stories or TikTok.' },
    ],
    faqs: [
      { question: 'Is original image quality maintained after cropping?', answer: 'Yes! The cropped region is sampled directly from the original image dimensions without unnecessary downsampling.' },
    ],
  },

  // 6. Watermark Remover
  {
    id: 'watermark-remover',
    name: 'Watermark Remover',
    slug: 'watermark-remover',
    route: '/tools/watermark-remover',
    category: 'image',
    categoryName: 'Image Tools',
    shortDescription: 'Remove unwanted stamps or timestamps using client-side boundary-aware inpainting.',
    fullDescription: 'Erase unwanted date stamps, small watermarks, or blemishes from images you own or are authorized to edit. Uses transparent client-side inpainting and texture diffusion with zero remote server uploads.',
    keywords: ['watermark remover', 'remove watermark', 'erase stamp', 'object remover', 'photo cleanup', 'inpainting tool'],
    icon: 'EraserIcon',
    status: 'active',
    supportedFormats: ['JPG', 'PNG', 'WebP'],
    instructions: [
      { step: 1, title: 'Upload Authorized Image', description: 'Select an image that you own or have explicit legal authorization to edit.' },
      { step: 2, title: 'Mark Unwanted Region', description: 'Use the interactive bounding box or brush tool to highlight the watermark or timestamp overlay.' },
      { step: 3, title: 'Apply Inpainting & Export', description: 'Click "Remove Watermark" to synthesize surrounding pixels. Use Before/After slider to review, then download.' },
    ],
    useCases: [
      { title: 'Camera Timestamp Removal', description: 'Clean up intrusive digital date and time stamps from personal family vacation photos.' },
      { title: 'Stock Preview Cleanup for Approved Assets', description: 'Tidy up layout drafts for imagery you have already purchased or licensed.' },
      { title: 'Small Blemish & Sensor Dust Retouching', description: 'Erase distracting dust specks or minor sensor artifacts from nature and sky shots.' },
    ],
    faqs: [
      { question: 'How does the removal technique work?', answer: 'Hastle Free uses a client-side boundary-aware inpainting algorithm. It samples surrounding textural boundaries and applies multi-pass bilinear diffusion to fill the selected mask smoothly.' },
      { question: 'What are the realistic limitations of this tool?', answer: 'Inpainting performs best on uniform, gradient, or subtly textured backgrounds (like skies, walls, fabrics, or water). If a large watermark covers complex foreground faces or intricate geometric textures, soft blending or slight blur may be perceptible. We believe in complete transparency rather than promising impossible magic.' },
      { question: 'Is copyright respected?', answer: 'Yes. This tool is provided solely for legitimate personal and professional retouching of images you own or have permission to modify. Do not use this tool to strip copyright notices from intellectual property you do not own.' },
    ],
    technicalNotes: [
      'Pure client-side HTML5 Canvas pixel manipulation',
      'Multi-pass Laplace boundary-aware diffusion',
      'Undo/Redo history stack with zero server storage',
    ],
  },

  // 7. Word Counter
  {
    id: 'word-counter',
    name: 'Word Counter',
    slug: 'word-counter',
    route: '/tools/word-counter',
    category: 'text',
    categoryName: 'Text Tools',
    shortDescription: 'Live word, character, sentence, and paragraph counter with reading time.',
    fullDescription: 'Comprehensive text analysis in real time. Calculate exact word counts, characters (with and without whitespace), sentences, paragraphs, reading speed, and keyword density.',
    keywords: ['word counter', 'character count', 'count words', 'reading time', 'text statistics', 'essay word counter'],
    icon: 'TypeIcon',
    status: 'active',
    badge: 'Popular',
    instructions: [
      { step: 1, title: 'Enter or Paste Text', description: 'Type directly into the editor or paste your document text.' },
      { step: 2, title: 'View Live Metrics', description: 'Metrics update instantaneously as you type — words, characters, sentences, paragraphs, and reading duration.' },
      { step: 3, title: 'Analyze or Copy', description: 'Review the top keyword frequency table or copy the sanitized text with one click.' },
    ],
    useCases: [
      { title: 'Academic Essays & Thesis', description: 'Keep student submissions precisely within strict instructor word count constraints (e.g. 1,500 – 2,000 words).' },
      { title: 'Blog & Content SEO', description: 'Benchmark content length against top ranking Google search competitors and target ideal read times.' },
      { title: 'Speeches & Presentations', description: 'Estimate exact speech delivery duration based on comfortable speaking rates (~130 words per minute).' },
    ],
    faqs: [
      { question: 'How is reading time calculated?', answer: 'Reading time is computed using the scientifically recognized average silent adult reading pace of 200 words per minute.' },
      { question: 'Is hyphenated text counted as one or two words?', answer: 'Standard hyphenated words (e.g. "state-of-the-art") are counted as single words in accordance with standard publishing conventions.' },
    ],
  },

  // 8. Character Counter
  {
    id: 'character-counter',
    name: 'Character Counter',
    slug: 'character-counter',
    route: '/tools/character-counter',
    category: 'text',
    categoryName: 'Text Tools',
    shortDescription: 'Count characters with/without spaces and track limits for X, Instagram, & SMS.',
    fullDescription: 'Monitor character count with precision. Includes dedicated interactive progress meters for major social media platforms, meta descriptions, and SMS message segments.',
    keywords: ['character counter', 'letter counter', 'twitter character count', 'sms length', 'social media limits'],
    icon: 'HashIcon',
    status: 'active',
    instructions: [
      { step: 1, title: 'Input Text', description: 'Type or paste your message or post draft.' },
      { step: 2, title: 'Check Social Limits', description: 'Watch live color-coded progress bars for X (Twitter), Instagram captions, LinkedIn, and SMS.' },
      { step: 3, title: 'Copy Draft', description: 'Copy your optimized copy to clipboard ready for publishing.' },
    ],
    useCases: [
      { title: 'X (Twitter) Posts', description: 'Ensure your message remains within the 280-character ceiling without awkward mid-sentence cutoffs.' },
      { title: 'Google SEO Meta Descriptions', description: 'Keep title tags under 60 characters and meta descriptions under 160 characters to avoid SERP truncation.' },
      { title: 'SMS Marketing Campaigns', description: 'Avoid costly multi-segment SMS billing charges by keeping broadcasts within 160 GSM-7 characters.' },
    ],
    faqs: [
      { question: 'Do spaces count as characters?', answer: 'Both totals are clearly shown: Total Characters (including whitespace) and Characters (excluding spaces).' },
    ],
  },

  // 9. Case Converter
  {
    id: 'case-converter',
    name: 'Case Converter',
    slug: 'case-converter',
    route: '/tools/case-converter',
    category: 'text',
    categoryName: 'Text Tools',
    shortDescription: 'Instantly convert text to UPPERCASE, lowercase, Title Case, Sentence case, and camelCase.',
    fullDescription: 'Switch between typographic cases with a single click. Supports UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Words, camelCase, snake_case, kebab-case, and PascalCase.',
    keywords: ['case converter', 'uppercase to lowercase', 'title case', 'sentence case', 'camelcase converter', 'capitalizer'],
    icon: 'PilcrowIcon',
    status: 'active',
    instructions: [
      { step: 1, title: 'Paste Text', description: 'Insert any text or code variable names into the workspace.' },
      { step: 2, title: 'Select Target Case', description: 'Click any case conversion button: UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, etc.' },
      { step: 3, title: 'Copy Result', description: 'Copy the transformed text to clipboard or reset anytime.' },
    ],
    useCases: [
      { title: 'Article & Headline Formatting', description: 'Quickly standardize blog post headers and subheadings into grammatically clean Title Case.' },
      { title: 'Accidental Caps Lock Recovery', description: 'Fix an entire document accidentally typed with Caps Lock enabled without retyping.' },
      { title: 'Developer Variable Formatting', description: 'Convert database column names or design tokens between snake_case, camelCase, and kebab-case.' },
    ],
    faqs: [
      { question: 'How does Title Case treat small words?', answer: 'Standard English title casing rules are applied, keeping minor prepositions and conjunctions (e.g., and, or, in, of, the) lowercase unless they are the first or last word.' },
    ],
  },

  // 10. Remove Extra Spaces
  {
    id: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    slug: 'remove-extra-spaces',
    route: '/tools/remove-extra-spaces',
    category: 'text',
    categoryName: 'Text Tools',
    shortDescription: 'Clean up messy text by collapsing duplicate spaces, trailing whitespace, and blank lines.',
    fullDescription: 'Sanitize messy copy. Collapse repeated consecutive spaces into single spaces, strip leading and trailing whitespace, eliminate redundant empty lines, and remove unwanted tab indents.',
    keywords: ['remove extra spaces', 'clean text', 'trim whitespace', 'remove blank lines', 'delete double spaces', 'text sanitizer'],
    icon: 'AlignLeftIcon',
    status: 'active',
    instructions: [
      { step: 1, title: 'Paste Content', description: 'Paste copied text from PDFs, OCR scans, or spreadsheets.' },
      { step: 2, title: 'Configure Cleaning Rules', description: 'Toggle options to collapse multiple spaces, trim lines, remove blank rows, or convert tabs to single spaces.' },
      { step: 3, title: 'Copy or Download', description: 'Copy the cleaned text or export as a clean .txt file.' },
    ],
    useCases: [
      { title: 'PDF & OCR Text Extraction', description: 'Clean up disjointed whitespace and irregular indents caused by copying text out of PDF viewers.' },
      { title: 'Data Cleaning & Spreadsheets', description: 'Normalize user-submitted names, addresses, or product descriptions before importing into databases.' },
      { title: 'Code & Markdown Formatting', description: 'Strip dangling trailing whitespace from markdown notes and source documents.' },
    ],
    faqs: [
      { question: 'Will this alter my actual words or punctuation?', answer: 'No. The tool strictly targets whitespace characters (spaces, tabs, empty newlines) and never alters words, digits, or punctuation marks.' },
    ],
  },

  // 11. Text Reverser
  {
    id: 'text-reverser',
    name: 'Text Reverser',
    slug: 'text-reverser',
    route: '/tools/text-reverser',
    category: 'text',
    categoryName: 'Text Tools',
    shortDescription: 'Reverse character sequence, flip word order, or invert line order with ease.',
    fullDescription: 'A versatile string manipulation tool. Reverse all characters, invert word order, reverse lines, or generate playful upside-down flipped unicode text.',
    keywords: ['text reverser', 'reverse text', 'backwards text generator', 'reverse words', 'flip text', 'palindrome checker'],
    icon: 'ArrowLeftRightIcon',
    status: 'active',
    instructions: [
      { step: 1, title: 'Enter Text', description: 'Type or paste the string you wish to invert.' },
      { step: 2, title: 'Choose Mode', description: 'Select: Reverse Characters, Reverse Words, Reverse Lines, or Flip Upside Down.' },
      { step: 3, title: 'Copy Output', description: 'Copy the reversed output or check palindrome properties.' },
    ],
    useCases: [
      { title: 'Palindrome Verification', description: 'Test whether words or sentences read identically forward and backward (e.g. "racecar").' },
      { title: 'Creative Social Typography', description: 'Create inverted text accents and fun flipped captions for bios or gaming tags.' },
      { title: 'Data Parsing & List Reversal', description: 'Invert chronological log records or lines from oldest-first to newest-first.' },
    ],
    faqs: [
      { question: 'Does word reversal keep individual word spelling intact?', answer: 'Yes! When "Reverse Words" mode is selected, the sentence order is inverted (e.g. "one two three" becomes "three two one") without spelling the individual words backwards.' },
    ],
  },

  // 12. Percentage Calculator
  {
    id: 'percentage-calculator',
    name: 'Percentage Calculator',
    slug: 'percentage-calculator',
    route: '/tools/percentage-calculator',
    category: 'calculators',
    categoryName: 'Calculators',
    shortDescription: 'Solve percentage of a number, percentage proportion, and percent increase/decrease.',
    fullDescription: 'Fast, accurate percentage computations across three versatile modes: calculate X% of Y, determine what percentage X is of Y, and find percentage increase or decrease with full formula breakdowns.',
    keywords: ['percentage calculator', 'percent of number', 'calculate percentage', 'percent increase calculator', 'percent decrease'],
    icon: 'PercentIcon',
    status: 'active',
    badge: 'Popular',
    instructions: [
      { step: 1, title: 'Select Calculation Mode', description: 'Pick: "What is X% of Y?", "X is what % of Y?", or "Percentage Change".' },
      { step: 2, title: 'Enter Values', description: 'Input your numbers. Decimals and negative numbers are fully supported.' },
      { step: 3, title: 'Review Step-by-Step Solution', description: 'See the exact result accompanied by the step-by-step mathematical formula used.' },
    ],
    useCases: [
      { title: 'Sales Tax & Tips', description: 'Quickly calculate 8.5% sales tax on a purchase or an 18% gratuity on a restaurant bill.' },
      { title: 'Financial Growth & Stocks', description: 'Compute percentage gains or declines in portfolio assets or quarterly company revenue.' },
      { title: 'Test Scores & Grades', description: 'Convert test raw scores (e.g. 47 out of 60) into standard percentage marks (78.33%).' },
    ],
    faqs: [
      { question: 'How is percentage change calculated?', answer: 'The formula is: ((New Value - Old Value) / |Old Value|) × 100%. A positive outcome represents an increase, while a negative outcome indicates a decrease.' },
      { question: 'What happens if the denominator is zero?', answer: 'Division by zero is mathematically undefined. Hastle Free safely detects zero denominators and displays an intuitive explanatory notice.' },
    ],
    technicalNotes: [
      'High-precision IEEE-754 floating-point rounding fix',
      'Division-by-zero protection',
      'Step-by-step formula breakdown display',
    ],
  },

  // 13. Discount Calculator
  {
    id: 'discount-calculator',
    name: 'Discount Calculator',
    slug: 'discount-calculator',
    route: '/tools/discount-calculator',
    category: 'calculators',
    categoryName: 'Calculators',
    shortDescription: 'Compute sale prices, total savings, stacked coupons, and optional sales tax.',
    fullDescription: 'Find your final price after sales discounts. Supports stacked double discounts (e.g. 20% off plus an extra 10% coupon), sales tax, and customizable currency symbols.',
    keywords: ['discount calculator', 'sale price calculator', 'coupon savings', 'markdown calculator', 'shopping calculator'],
    icon: 'BadgePercentIcon',
    status: 'active',
    instructions: [
      { step: 1, title: 'Enter Original Price', description: 'Type the sticker or list price of the item.' },
      { step: 2, title: 'Specify Discounts & Tax', description: 'Enter the discount percentage, optional secondary coupon %, and local sales tax %.' },
      { step: 3, title: 'Review Total Breakdown', description: 'Instantly view your total savings, tax amount, and the final checkout price.' },
    ],
    useCases: [
      { title: 'Black Friday & Clearance Shopping', description: 'Know exactly what you will pay at checkout before reaching the register.' },
      { title: 'Retail Business Markdowns', description: 'Store owners can plan discount promotions and compute net unit margins quickly.' },
    ],
    faqs: [
      { question: 'How do stacked discounts work (e.g. 20% + 10%)?', answer: 'Stacked discounts are computed sequentially: the primary 20% discount is applied first, then the additional 10% coupon is deducted from that reduced subtotal rather than a simple 30% addition.' },
    ],
  },

  // 14. Age Calculator
  {
    id: 'age-calculator',
    name: 'Age Calculator',
    slug: 'age-calculator',
    route: '/tools/age-calculator',
    category: 'calculators',
    categoryName: 'Calculators',
    shortDescription: 'Calculate exact age in years, months, and days, plus days lived & next birthday.',
    fullDescription: 'Calculate exact age between birthdate and today (or any custom reference date). Discover total days lived, hours, minutes, day of the week you were born, and countdown to your next birthday.',
    keywords: ['age calculator', 'calculate my age', 'how old am i', 'exact age in days', 'birthday countdown', 'chronological age'],
    icon: 'CalendarIcon',
    status: 'active',
    instructions: [
      { step: 1, title: 'Select Date of Birth', description: 'Choose your birth year, month, and day.' },
      { step: 2, title: 'Choose Reference Date', description: 'Defaults to current local date, or pick a custom date in the past or future.' },
      { step: 3, title: 'View Lifespan Metrics', description: 'See your age breakdown in years, months, days, total elapsed hours, and next birthday countdown.' },
    ],
    useCases: [
      { title: 'Official Forms & Eligibility', description: 'Verify precise legal age for sports divisions, school enrollments, or driver license qualifications.' },
      { title: 'Milestone Celebrations', description: 'Find out when someone reaches their 10,000th or 20,000th day of life for unique party themes.' },
    ],
    faqs: [
      { question: 'Does the calculator account for leap years?', answer: 'Yes, full calendar mathematics including leap years (such as February 29th) are accurately calculated using the standard Gregorian calendar.' },
      { question: 'Is my birth date saved or transmitted?', answer: 'Never. The date calculation executes strictly within your browser. No personal data is sent across the internet.' },
    ],
  },

  // 15. Average Calculator
  {
    id: 'average-calculator',
    name: 'Average Calculator',
    slug: 'average-calculator',
    route: '/tools/average-calculator',
    category: 'calculators',
    categoryName: 'Calculators',
    shortDescription: 'Compute arithmetic mean, median, mode, sum, range, and standard deviation.',
    fullDescription: 'Fast statistical analysis for any dataset. Paste comma, space, or newline-separated numbers to instantly compute Mean, Median, Mode, Range, Sum, Count, Min, Max, and Sample Standard Deviation.',
    keywords: ['average calculator', 'calculate mean', 'median calculator', 'mode calculator', 'find average', 'standard deviation'],
    icon: 'BarChart2Icon',
    status: 'active',
    instructions: [
      { step: 1, title: 'Input Numbers', description: 'Paste or type numbers separated by commas, spaces, or newlines (e.g. 12, 15, 23, 44).' },
      { step: 2, title: 'Inspect Statistics', description: 'All statistical measures recalculate in real time as you adjust numbers.' },
      { step: 3, title: 'Copy Breakdown', description: 'Copy the results table or sorted number sequence for reports or homework.' },
    ],
    useCases: [
      { title: 'Grade Point & Exam Averages', description: 'Calculate class score averages, GPA trends, or student semester marks.' },
      { title: 'Scientific Data & Lab Experiments', description: 'Determine mean and sample standard deviation across multiple trial repetitions.' },
      { title: 'Business Performance Tracking', description: 'Analyze average monthly sales, call center response times, or customer order values.' },
    ],
    faqs: [
      { question: 'What is the difference between Mean and Median?', answer: 'The Mean is the arithmetic average (sum divided by count). The Median is the middle number when the dataset is sorted in order, making it resilient to extreme outliers.' },
    ],
  },

  // 16. Profit Margin Calculator
  {
    id: 'profit-margin-calculator',
    name: 'Profit Margin Calculator',
    slug: 'profit-margin-calculator',
    route: '/tools/profit-margin-calculator',
    category: 'calculators',
    categoryName: 'Calculators',
    shortDescription: 'Calculate gross profit, margin percentage, markup percentage, and target selling price.',
    fullDescription: 'Master retail and product pricing. Calculate Gross Profit, Profit Margin (%), and Markup (%) from cost and revenue, or calculate your required selling price given a target margin.',
    keywords: ['profit margin calculator', 'markup calculator', 'gross profit', 'margin vs markup', 'pricing calculator'],
    icon: 'TrendingUpIcon',
    status: 'active',
    badge: 'Business',
    instructions: [
      { step: 1, title: 'Enter Cost and Revenue', description: 'Input your unit production/purchase cost and selling price.' },
      { step: 2, title: 'Or Calculate from Target Margin', description: 'Switch mode to enter cost and desired margin percentage to discover your target price.' },
      { step: 3, title: 'Understand Margin vs Markup', description: 'Review the clear comparison table detailing the fundamental difference between margin and markup.' },
    ],
    useCases: [
      { title: 'Ecommerce Store Pricing', description: 'Price inventory items to guarantee healthy profitability after manufacturing and wholesale fees.' },
      { title: 'Freelance & Agency Proposals', description: 'Ensure contractor hourly rates cover overhead and deliver target operating margins.' },
      { title: 'Restaurant Food Costing', description: 'Standardize menu pricing against target 70% food gross margins.' },
    ],
    faqs: [
      { question: 'What is the key difference between Profit Margin and Markup?', answer: 'Margin is profit as a percentage of Selling Price (Profit / Revenue × 100). Markup is profit as a percentage of Cost (Profit / Cost × 100). For example, if an item costs $50 and sells for $100: Gross Profit is $50, Margin is 50%, and Markup is 100%.' },
    ],
  },

  // Upcoming Roadmap Tools (Section 6 requirement: PDF & Developer tools clearly labeled as unavailable/coming-soon)
  {
    id: 'pdf-compressor',
    name: 'PDF Compressor',
    slug: 'pdf-compressor',
    route: '/categories/pdf-tools',
    category: 'pdf',
    categoryName: 'PDF Tools',
    shortDescription: 'Upcoming client-side PDF document optimizer to reduce file weight.',
    fullDescription: 'Our upcoming PDF compressor will optimize vector streams and image elements right in your browser with zero remote uploads. Coming soon in our next release!',
    keywords: ['pdf compressor', 'compress pdf', 'shrink pdf'],
    icon: 'FilesIcon',
    status: 'coming-soon',
    instructions: [],
    useCases: [],
    faqs: [],
  },
  {
    id: 'pdf-merge',
    name: 'PDF Merger',
    slug: 'pdf-merge',
    route: '/categories/pdf-tools',
    category: 'pdf',
    categoryName: 'PDF Tools',
    shortDescription: 'Upcoming tool to combine multiple PDF documents into a single file.',
    fullDescription: 'Reorder, combine, and merge multiple PDF files locally on your computer with complete privacy.',
    keywords: ['merge pdf', 'combine pdf', 'join pdf'],
    icon: 'FilesIcon',
    status: 'coming-soon',
    instructions: [],
    useCases: [],
    faqs: [],
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter & Validator',
    slug: 'json-formatter',
    route: '/categories/developer-tools',
    category: 'developer',
    categoryName: 'Developer Tools',
    shortDescription: 'Upcoming developer utility to beautify, minify, and validate JSON payloads.',
    fullDescription: 'Inspect syntax errors, format nested objects, and minify JSON data for production payloads.',
    keywords: ['json formatter', 'json beautifier', 'json validator'],
    icon: 'CodeIcon',
    status: 'coming-soon',
    instructions: [],
    useCases: [],
    faqs: [],
  },
  {
    id: 'base64-converter',
    name: 'Base64 Encoder / Decoder',
    slug: 'base64-converter',
    route: '/categories/developer-tools',
    category: 'developer',
    categoryName: 'Developer Tools',
    shortDescription: 'Upcoming utility to convert text and images to and from Base64 strings.',
    fullDescription: 'Easily encode and decode strings, binary blobs, and data URIs directly in your browser.',
    keywords: ['base64 encoder', 'base64 decoder', 'data uri'],
    icon: 'CodeIcon',
    status: 'coming-soon',
    instructions: [],
    useCases: [],
    faqs: [],
  },
];

export function getAllTools(): ToolItem[] {
  return TOOLS;
}

export function getActiveTools(): ToolItem[] {
  return TOOLS.filter(t => t.status === 'active');
}

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS.find(t => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): ToolItem[] {
  return TOOLS.filter(t => t.category === category);
}

export function getPopularTools(): ToolItem[] {
  // Return explicitly curated popular tools list (Section 4.G: "use an explicitly curated popular-tools list rather than fabricated popularity metrics")
  const popularSlugs = [
    'image-compressor',
    'percentage-calculator',
    'word-counter',
    'image-resizer',
    'watermark-remover',
    'discount-calculator',
    'case-converter',
    'age-calculator',
  ];
  return popularSlugs
    .map(slug => TOOLS.find(t => t.slug === slug))
    .filter((t): t is ToolItem => Boolean(t));
}

export function getRelatedTools(currentToolId: string, limit: number = 3): ToolItem[] {
  const current = TOOLS.find(t => t.id === currentToolId);
  if (!current) return getActiveTools().slice(0, limit);

  // Match same category first, excluding current
  const sameCategory = TOOLS.filter(t => t.category === current.category && t.id !== currentToolId && t.status === 'active');
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  // Fill remainder from other active tools
  const others = TOOLS.filter(t => t.category !== current.category && t.id !== currentToolId && t.status === 'active');
  return [...sameCategory, ...others].slice(0, limit);
}

export function searchTools(query: string): ToolItem[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  return TOOLS.filter(t => {
    if (t.name.toLowerCase().includes(clean)) return true;
    if (t.shortDescription.toLowerCase().includes(clean)) return true;
    if (t.categoryName.toLowerCase().includes(clean)) return true;
    return t.keywords.some(k => k.toLowerCase().includes(clean));
  });
}
