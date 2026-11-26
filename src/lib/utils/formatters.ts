export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 B';
  if (isNaN(bytes) || bytes < 0) return '0 B';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const safeI = Math.min(i, sizes.length - 1);

  return `${parseFloat((bytes / Math.pow(k, safeI)).toFixed(dm))} ${sizes[safeI]}`;
}

export function formatNumber(num: number, decimals: number = 2): string {
  if (isNaN(num)) return '0';
  return Number.isInteger(num) ? num.toLocaleString() : num.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function formatCurrency(amount: number, currencySymbol: string = '$'): string {
  if (isNaN(amount)) return `${currencySymbol}0.00`;
  const formatted = amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currencySymbol}${formatted}`;
}

export function calculateReadingTime(wordCount: number): { minutes: number; seconds: number; text: string } {
  // Recognized standard adult reading speed: 200 words per minute
  if (wordCount <= 0) return { minutes: 0, seconds: 0, text: '< 1 min read' };
  const totalMinutes = wordCount / 200;
  const minutes = Math.floor(totalMinutes);
  const seconds = Math.round((totalMinutes - minutes) * 60);

  if (minutes === 0) {
    return { minutes: 0, seconds: Math.max(1, seconds), text: `${Math.max(1, seconds)} sec read` };
  }
  return {
    minutes,
    seconds,
    text: seconds > 0 ? `${minutes} min ${seconds} sec read` : `${minutes} min read`,
  };
}

export function calculateSpeakingTime(wordCount: number): { minutes: number; text: string } {
  // Comfortable spoken speech pace: 130 words per minute
  if (wordCount <= 0) return { minutes: 0, text: '< 1 min speech' };
  const minutes = Math.ceil(wordCount / 130);
  return { minutes, text: `~${minutes} min speech` };
}
