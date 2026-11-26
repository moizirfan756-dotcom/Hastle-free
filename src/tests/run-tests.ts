/**
 * Hastle Free Automated Verification Test Suite
 * Tests all calculator formulas, text transformations, zero-division handling, and formatters.
 */

import {
  calculatePercentageOf,
  calculateWhatPercentageIs,
  calculatePercentageChange,
  calculateDiscount,
  calculateAge,
  calculateStatistics,
  parseNumberList,
  calculateProfitMarginFromRevenue,
  calculateSellingPriceFromMargin,
} from '../lib/calculators/math.ts';

import {
  analyzeText,
  getSocialMediaLimits,
  toUpperCase,
  toLowerCase,
  toTitleCase,
  toSentenceCase,
  toCamelCase,
  toSnakeCase,
  toKebabCase,
  cleanExtraSpaces,
  reverseCharacters,
  reverseWords,
  reverseLines,
  flipUpsideDown,
} from '../lib/text/transformations.ts';

import { formatBytes, formatCurrency } from '../lib/utils/formatters.ts';
import { getToolBySlug } from '../lib/tools/registry.ts';
import { generateToolSeoMetadata } from '../lib/seo/meta.ts';
import {
  getRecentTools,
  recordRecentTool,
  clearRecentTools,
} from '../lib/tools/recent.ts';
import { TRANSLATIONS } from '../lib/i18n/translations.ts';
import {
  getLocalizedCategories,
  getLocalizedActiveTools,
  getLocalizedToolBySlug,
  searchLocalizedTools,
} from '../lib/i18n/toolTranslations.ts';
import {
  getStoredLanguage,
  saveStoredLanguage,
} from '../lib/i18n/LanguageContext.tsx';
import {
  createEmptySummary,
  computeUpdatedSummary,
  getUserToolRating,
  saveUserToolRating,
  isValidRating,
} from '../lib/tools/ratings.ts';

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    passed++;
    console.log(`  ✓ ${message}`);
  } else {
    failed++;
    console.error(`  ✗ FAIL: ${message}`);
  }
}

function runAllTests() {
  console.log('\n--- 1. Testing Percentage Calculations ---');
  // 15% of 80 = 12
  const p1 = calculatePercentageOf(15, 80);
  assert(p1.value === 12, '15% of 80 should be 12');

  // 25 is what % of 200 = 12.5%
  const p2 = calculateWhatPercentageIs(25, 200);
  assert(p2.percentage === 12.5, '25 of 200 should be 12.5%');

  // Division by zero in percentage
  const pZero = calculateWhatPercentageIs(25, 0);
  assert(pZero.percentage === 0 && pZero.formula.includes('Undefined'), 'Division by zero is handled safely');

  // Percentage change from 50 to 75 = 50% increase
  const p3 = calculatePercentageChange(50, 75);
  assert(p3.changePercentage === 50 && p3.type === 'increase', '50 to 75 should be 50% increase');

  // Percentage change decrease from 100 to 80 = 20% decrease
  const p4 = calculatePercentageChange(100, 80);
  assert(p4.changePercentage === 20 && p4.type === 'decrease', '100 to 80 should be 20% decrease');

  // Percentage change from 0 baseline
  const pFromZero = calculatePercentageChange(0, 50);
  assert(pFromZero.formula.includes('Cannot compute'), 'Baseline zero change handled safely');

  console.log('\n--- 2. Testing Discount & Tax Calculations ---');
  // $100 with 20% discount = $80
  const d1 = calculateDiscount(100, 20, 0, 0);
  assert(d1.finalPrice === 80 && d1.totalSaved === 20, '$100 with 20% discount should equal $80');

  // $100 with 20% + stacked 10% coupon = $72 ($80 - $8)
  const d2 = calculateDiscount(100, 20, 10, 0);
  assert(d2.finalPrice === 72 && d2.totalSaved === 28, 'Stacked 20% + 10% on $100 equals $72');

  // $100 with 20% discount and 10% tax = $80 + $8 = $88
  const d3 = calculateDiscount(100, 20, 0, 10);
  assert(d3.finalPrice === 88 && d3.taxAmount === 8, '$80 subtotal with 10% tax equals $88 final price');

  console.log('\n--- 3. Testing Age Calculations ---');
  // Age from 2000-01-01 to 2026-01-01
  const age1 = calculateAge('2000-01-01', '2026-01-01');
  assert(age1.isValid && age1.years === 26 && age1.months === 0 && age1.days === 0, 'Age from 2000-01-01 to 2026-01-01 is 26 years');

  // Future birthdate validation
  const ageFuture = calculateAge('2030-01-01', '2026-01-01');
  assert(!ageFuture.isValid && Boolean(ageFuture.errorMessage), 'Future birthdate correctly flagged as invalid');

  console.log('\n--- 4. Testing Statistical Calculations ---');
  const nums = parseNumberList('10, 20, 20, 30, 40, 50, 70');
  assert(nums.length === 7, 'Parsed 7 numbers from string');

  const stats = calculateStatistics(nums)!;
  assert(stats.count === 7, 'Count is 7');
  assert(stats.sum === 240, 'Sum is 240');
  assert(Math.abs(stats.mean - 34.2857) < 0.01, 'Mean is ~34.29');
  assert(stats.median === 30, 'Median is 30');
  assert(stats.modes.length === 1 && stats.modes[0] === 20, 'Mode is 20');
  assert(stats.min === 10 && stats.max === 70 && stats.range === 60, 'Range is 60');

  // Empty stats
  const emptyStats = calculateStatistics([]);
  assert(emptyStats === null, 'Empty array returns null safely');

  console.log('\n--- 5. Testing Profit Margin & Markup ---');
  // Cost 50, Revenue 100 => Profit 50, Margin 50%, Markup 100%
  const pm = calculateProfitMarginFromRevenue(50, 100);
  assert(pm.grossProfit === 50, 'Gross profit is $50');
  assert(pm.marginPercent === 50, 'Margin is 50%');
  assert(pm.markupPercent === 100, 'Markup is 100%');

  // Reverse selling price: Cost $60 with target 40% margin => Target price $100 ($60 / (1 - 0.40))
  const target = calculateSellingPriceFromMargin(60, 40);
  assert(target.targetPrice === 100, 'Cost $60 with 40% target margin requires $100 selling price');

  // Invalid margin >= 100%
  const invalidMargin = calculateSellingPriceFromMargin(50, 100);
  assert(!invalidMargin.isValid, '100% margin handled safely as invalid');

  console.log('\n--- 6. Testing Text Analytics & Case Transformations ---');
  const sample = 'The quick brown fox jumps over the lazy dog. It was a sunny day!';
  const metrics = analyzeText(sample);
  assert(metrics.words === 14, 'Word count is 14');
  assert(metrics.sentences === 2, 'Sentence count is 2');

  const social = getSocialMediaLimits(100);
  const xLimit = social.find(s => s.platform === 'x');
  assert(xLimit?.remaining === 180 && !xLimit.isExceeded, 'X remaining characters correctly computed');

  assert(toUpperCase('hello world') === 'HELLO WORLD', 'Uppercase works');
  assert(toLowerCase('HELLO WORLD') === 'hello world', 'Lowercase works');
  assert(toTitleCase('the lord of the rings') === 'The Lord of the Rings', 'Title case respects minor prepositions');
  assert(toSentenceCase('hello world. test sentence!') === 'Hello world. Test sentence!', 'Sentence case works');
  assert(toCamelCase('font size px') === 'fontSizePx', 'CamelCase works');
  assert(toSnakeCase('fontSizePx') === 'font_size_px', 'SnakeCase works');
  assert(toKebabCase('fontSizePx') === 'font-size-px', 'KebabCase works');

  console.log('\n--- 7. Testing Whitespace Sanitization & Reversal ---');
  const messy = '   Hello    World!   \n\n\n  Line 2   ';
  const cleaned = cleanExtraSpaces(messy, {
    collapseSpaces: true,
    trimLines: true,
    removeBlankLines: true,
    normalizeTabs: true,
  });
  assert(cleaned === 'Hello World!\nLine 2', 'Extra spaces and blank lines collapsed');

  assert(reverseCharacters('apple') === 'elppa', 'Reverse characters works');
  assert(reverseWords('quick brown fox') === 'fox brown quick', 'Reverse words works');
  assert(reverseLines('line1\nline2') === 'line2\nline1', 'Reverse lines works');
  assert(flipUpsideDown('hastle') === 'ǝlʇsɐɥ', 'Upside down flip works');

  console.log('\n--- 8. Testing Formatters ---');
  assert(formatBytes(1024) === '1 KB', '1024 bytes is 1 KB');
  assert(formatBytes(1048576) === '1 MB', '1048576 bytes is 1 MB');
  assert(formatCurrency(24.5) === '$24.50', 'Currency formatted with 2 decimal places');

  console.log('\n--- 9. Testing SEO & JSON-LD Generation ---');
  const compressor = getToolBySlug('image-compressor')!;
  const seo = generateToolSeoMetadata({ tool: compressor, baseUrl: 'https://hastlefree.example.com' });
  assert(seo.canonicalUrl === 'https://hastlefree.example.com/tools/image-compressor', 'Canonical URL matches tool route');
  assert(seo.openGraph.title.includes('Image Compressor'), 'Open Graph title includes tool name');
  assert(seo.openGraph.type === 'website', 'Open Graph type is website');
  assert(seo.jsonLd['@context'] === 'https://schema.org', 'JSON-LD context is schema.org');
  assert(Array.isArray(seo.jsonLd['@graph']), 'JSON-LD structured graph is an array');
  const appSchema = seo.jsonLd['@graph'].find((g: any) => g['@type'] === 'WebApplication');
  assert(appSchema?.name === 'Image Compressor', 'Schema includes WebApplication with correct tool name');
  assert(appSchema?.offers?.price === '0', 'Schema declares free offer ($0)');

  console.log('\n--- 10. Testing Recently Used Tools & localStorage Persistence ---');
  const storageMap = new Map<string, string>();
  (globalThis as any).window = globalThis;
  (globalThis as any).localStorage = {
    getItem: (key: string) => storageMap.get(key) ?? null,
    setItem: (key: string, val: string) => storageMap.set(key, val),
    removeItem: (key: string) => storageMap.delete(key),
    clear: () => storageMap.clear(),
  };

  // Initial should be empty
  clearRecentTools();
  assert(getRecentTools().length === 0, 'Recent tools is initially empty');

  // Record one tool
  recordRecentTool('word-counter');
  let recent = getRecentTools();
  assert(recent.length === 1 && recent[0].slug === 'word-counter', 'Records single tool correctly');

  // Record second and third tool
  recordRecentTool('image-compressor');
  recordRecentTool('percentage-calculator');
  recent = getRecentTools();
  assert(recent.length === 3, 'Stores up to 3 tools');
  assert(recent[0].slug === 'percentage-calculator', 'Most recently accessed tool is first in array');
  assert(recent[1].slug === 'image-compressor', 'Second most recent is at index 1');
  assert(recent[2].slug === 'word-counter', 'Oldest is at index 2');

  // Record a 4th tool -> should drop oldest ('word-counter') and cap at 3
  recordRecentTool('age-calculator');
  recent = getRecentTools();
  assert(recent.length === 3, 'Maintains strict max cap of 3 tools');
  assert(recent[0].slug === 'age-calculator', 'Newest tool is at index 0');
  assert(recent[1].slug === 'percentage-calculator', 'percentage-calculator shifted to index 1');
  assert(recent[2].slug === 'image-compressor', 'image-compressor shifted to index 2');
  assert(!recent.some((t) => t.slug === 'word-counter'), 'Oldest tool word-counter was evicted');

  // Re-accessing an existing tool promotes it to front without duplicates
  recordRecentTool('image-compressor');
  recent = getRecentTools();
  assert(recent.length === 3, 'No duplicate tools added');
  assert(recent[0].slug === 'image-compressor', 'Promoted tool moves to position 0');
  assert(recent[1].slug === 'age-calculator', 'Previous head shifted down');

  // Clear recent tools
  clearRecentTools();
  assert(getRecentTools().length === 0, 'clearRecentTools removes all entries from storage');

  console.log('\n--- 11. Testing Multi-Language (i18n) Switcher & Translations ---');
  // Dictionary parity between English and Spanish
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  const esKeys = Object.keys(TRANSLATIONS.es).sort();
  assert(
    JSON.stringify(enKeys) === JSON.stringify(esKeys),
    'English and Spanish dictionaries share identical top-level sections'
  );
  assert(TRANSLATIONS.en.home.faqs.length === TRANSLATIONS.es.home.faqs.length, 'Home FAQs match in count');
  assert(TRANSLATIONS.en.faqPage.faqs.length === TRANSLATIONS.es.faqPage.faqs.length, 'Help Center FAQs match in count');

  // Localized categories and tools
  const esCategories = getLocalizedCategories('es');
  assert(esCategories.length === 5, 'All 5 categories returned for Spanish locale');
  assert(esCategories[0].name === 'Herramientas de Imagen', 'Category 1 localized to Spanish');

  const esTools = getLocalizedActiveTools('es');
  assert(esTools.length === 16, 'All 16 active tools returned for Spanish locale');
  const esCompressor = getLocalizedToolBySlug('image-compressor', 'es')!;
  assert(esCompressor.name === 'Compresor de Imágenes', 'Image Compressor name localized to Spanish');
  assert(esCompressor.categoryName === 'Herramientas de Imagen', 'Image Compressor category localized to Spanish');

  // Localized search works in both Spanish and English keywords
  const esSearchRes = searchLocalizedTools('comprimir', 'es');
  assert(
    esSearchRes.some((item) => item.slug === 'image-compressor' && item.name === 'Compresor de Imágenes'),
    'Spanish search finds localized Image Compressor'
  );

  // Language persistence in localStorage
  storageMap.clear();
  assert(getStoredLanguage() === 'en', 'Default language falls back to English when unset');
  saveStoredLanguage('es');
  assert(getStoredLanguage() === 'es', 'Persists Spanish language preference in localStorage');
  saveStoredLanguage('en');
  assert(getStoredLanguage() === 'en', 'Switches persisted preference back to English');

  console.log('\n--- 12. Testing 5-Star Tool Rating Logic & Persistence ---');
  assert(isValidRating(1) && isValidRating(5) && !isValidRating(0) && !isValidRating(6) && !isValidRating(3.5), 'Validates integer ratings strictly from 1 to 5');

  let ratingSummary = createEmptySummary('image-compressor');
  assert(ratingSummary.averageRating === 0 && ratingSummary.totalRatings === 0, 'Empty rating summary starts at 0');

  ratingSummary = computeUpdatedSummary(ratingSummary, 5);
  assert(ratingSummary.averageRating === 5 && ratingSummary.totalRatings === 1, 'First 5-star vote sets average 5.0 and count 1');

  ratingSummary = computeUpdatedSummary(ratingSummary, 3);
  assert(ratingSummary.averageRating === 4 && ratingSummary.totalRatings === 2, 'Second 3-star vote updates average to 4.0 and count 2');

  // Updating an existing user vote from 3 -> 4 replaces the vote rather than double counting
  ratingSummary = computeUpdatedSummary(ratingSummary, 4, 3);
  assert(ratingSummary.totalRatings === 2 && ratingSummary.averageRating === 4.5, 'Updating vote from 3 to 4 adjusts average to 4.5 without incrementing count');

  // Local persistence per tool slug
  storageMap.clear();
  assert(getUserToolRating('word-counter') === null, 'Returns null when tool has not been rated locally');
  saveUserToolRating('word-counter', 5, 'Super fast word counter!');
  const savedRating = getUserToolRating('word-counter');
  assert(
    savedRating !== null && savedRating.rating === 5 && savedRating.comment === 'Super fast word counter!',
    'Persists user star rating and optional comment per tool slug'
  );
  assert(TRANSLATIONS.en.toolRating.labels.length === 5 && TRANSLATIONS.es.toolRating.labels.length === 5, 'Both languages provide 5 star rating labels');

  console.log(`\n========================================`);
  console.log(`TEST SUMMARY: ${passed} Passed, ${failed} Failed`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runAllTests();
