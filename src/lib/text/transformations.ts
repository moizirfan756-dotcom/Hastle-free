export interface TextMetrics {
  words: number;
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  keywordDensity: { word: string; count: number; percentage: number }[];
}

export function analyzeText(text: string): TextMetrics {
  const charactersWithSpaces = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, '').length;

  // Words: sequence of non-whitespace characters
  const trimmed = text.trim();
  const wordsArray = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const words = wordsArray.length;

  // Paragraphs: delimited by one or more newlines
  const paragraphs = trimmed ? trimmed.split(/\n+/).filter(p => p.trim().length > 0).length : 0;

  // Sentences: separated by punctuation . ! ? followed by space or end of text
  const sentenceMatches = trimmed ? trimmed.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) : null;
  const sentences = sentenceMatches ? sentenceMatches.filter(s => s.trim().length > 0).length : 0;

  // Reading time (200 wpm) & speaking time (130 wpm)
  const readingTimeMinutes = Math.max(0, Math.ceil(words / 200));
  const speakingTimeMinutes = Math.max(0, Math.ceil(words / 130));

  // Keyword density
  const frequencyMap = new Map<string, number>();
  const stopWords = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
    'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
    'to', 'was', 'were', 'will', 'with', 'this', 'but', 'they', 'have',
  ]);

  for (const word of wordsArray) {
    const clean = word.toLowerCase().replace(/[^a-z0-9]/gi, '');
    if (clean.length > 2 && !stopWords.has(clean)) {
      frequencyMap.set(clean, (frequencyMap.get(clean) || 0) + 1);
    }
  }

  const keywordDensity = Array.from(frequencyMap.entries())
    .map(([w, count]) => ({
      word: w,
      count,
      percentage: words > 0 ? Number(((count / words) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    words,
    charactersWithSpaces,
    charactersWithoutSpaces,
    sentences,
    paragraphs,
    readingTimeMinutes,
    speakingTimeMinutes,
    keywordDensity,
  };
}

export interface SocialMediaLimit {
  platform: string;
  name: string;
  maxCharacters: number;
  currentCharacters: number;
  remaining: number;
  percentUsed: number;
  isExceeded: boolean;
}

export function getSocialMediaLimits(charCount: number): SocialMediaLimit[] {
  const platforms = [
    { platform: 'x', name: 'X / Twitter Post', max: 280 },
    { platform: 'instagram', name: 'Instagram Caption', max: 2200 },
    { platform: 'linkedin', name: 'LinkedIn Post', max: 3000 },
    { platform: 'sms', name: 'SMS (Single GSM-7)', max: 160 },
    { platform: 'meta', name: 'Facebook Post', max: 63206 },
    { platform: 'seo_title', name: 'SEO Title Tag', max: 60 },
    { platform: 'seo_meta', name: 'SEO Meta Description', max: 160 },
  ];

  return platforms.map(p => {
    const remaining = p.max - charCount;
    const percentUsed = Math.min(100, Math.round((charCount / p.max) * 100));
    return {
      platform: p.platform,
      name: p.name,
      maxCharacters: p.max,
      currentCharacters: charCount,
      remaining,
      percentUsed,
      isExceeded: remaining < 0,
    };
  });
}

// Case transformations
export function toUpperCase(str: string): string {
  return str.toUpperCase();
}

export function toLowerCase(str: string): string {
  return str.toLowerCase();
}

export function toTitleCase(str: string): string {
  const smallWords = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);
  return str.replace(/[A-Za-z0-9\u00C0-\u00FF]+[^\s-]*/g, (match, index, title) => {
    const lower = match.toLowerCase();
    // First or last word is always capitalized
    if (index === 0 || index + match.length === title.length) {
      return match.charAt(0).toUpperCase() + match.slice(1).toLowerCase();
    }
    if (smallWords.has(lower)) {
      return lower;
    }
    return match.charAt(0).toUpperCase() + match.slice(1).toLowerCase();
  });
}

export function toSentenceCase(str: string): string {
  return str.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
}

export function toCapitalizedCase(str: string): string {
  return str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

export function toCamelCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/^([A-Z])/, c => c.toLowerCase());
}

export function toPascalCase(str: string): string {
  const camel = toCamelCase(str);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

export function toSnakeCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
}

export function toKebabCase(str: string): string {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

export function toInverseCase(str: string): string {
  return str
    .split('')
    .map(c => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
    .join('');
}

// Whitespace Sanitization
export interface CleanSpacesOptions {
  collapseSpaces: boolean;
  trimLines: boolean;
  removeBlankLines: boolean;
  normalizeTabs: boolean;
}

export function cleanExtraSpaces(text: string, options: CleanSpacesOptions): string {
  let result = text;

  if (options.normalizeTabs) {
    result = result.replace(/\t/g, ' ');
  }

  if (options.collapseSpaces) {
    // Collapse 2 or more horizontal spaces into 1
    result = result.replace(/[^\S\r\n]+/g, ' ');
  }

  if (options.trimLines) {
    // Trim each line
    result = result
      .split('\n')
      .map(line => line.trim())
      .join('\n');
  }

  if (options.removeBlankLines) {
    result = result
      .split('\n')
      .filter(line => line.trim().length > 0)
      .join('\n');
  }

  return result.trim();
}

// Text Reverser
export function reverseCharacters(text: string): string {
  return Array.from(text).reverse().join('');
}

export function reverseWords(text: string): string {
  // Preserve line breaks while reversing word tokens within each line
  return text
    .split('\n')
    .map(line => line.split(/\s+/).reverse().join(' '))
    .join('\n');
}

export function reverseLines(text: string): string {
  return text.split('\n').reverse().join('\n');
}

// Upside down unicode text map
const FLIP_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ',
  j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: 'q', C: 'Ɔ', D: 'p', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I',
  J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Q', R: 'y',
  S: 'S', T: '┴', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ',
  '8': '8', '9': '6', '0': '0',
  '.': '˙', ',': '\'', '\'': ',', '"': '„', '?': '¿', '!': '¡', '(': ')',
  ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<',
  '_': '‾',
};

export function flipUpsideDown(text: string): string {
  return Array.from(text)
    .reverse()
    .map(char => FLIP_MAP[char] || char)
    .join('');
}
