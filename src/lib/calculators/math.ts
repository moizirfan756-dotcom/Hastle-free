export interface PercentageOfResult {
  value: number;
  formula: string;
  steps: string[];
}

export interface PercentageIsWhatResult {
  percentage: number;
  formula: string;
  steps: string[];
}

export interface PercentageChangeResult {
  changePercentage: number;
  type: 'increase' | 'decrease' | 'neutral';
  absoluteDifference: number;
  formula: string;
  steps: string[];
}

export function calculatePercentageOf(percentage: number, total: number): PercentageOfResult {
  const value = (percentage / 100) * total;
  const rounded = Number(value.toFixed(4));
  return {
    value: rounded,
    formula: `(${percentage} ÷ 100) × ${total} = ${rounded}`,
    steps: [
      `Step 1: Convert the percentage to a decimal: ${percentage} ÷ 100 = ${percentage / 100}`,
      `Step 2: Multiply the decimal by the total number: ${percentage / 100} × ${total} = ${rounded}`,
    ],
  };
}

export function calculateWhatPercentageIs(part: number, whole: number): PercentageIsWhatResult {
  if (whole === 0) {
    return {
      percentage: 0,
      formula: 'Undefined (division by zero is impossible)',
      steps: ['The denominator (whole number) cannot be zero because division by zero is undefined.'],
    };
  }
  const percentage = (part / whole) * 100;
  const rounded = Number(percentage.toFixed(4));
  return {
    percentage: rounded,
    formula: `(${part} ÷ ${whole}) × 100% = ${rounded}%`,
    steps: [
      `Step 1: Divide the partial amount by the total amount: ${part} ÷ ${whole} = ${(part / whole).toFixed(6)}`,
      `Step 2: Multiply by 100 to convert to a percentage: ${(part / whole).toFixed(6)} × 100 = ${rounded}%`,
    ],
  };
}

export function calculatePercentageChange(fromValue: number, toValue: number): PercentageChangeResult {
  if (fromValue === 0) {
    return {
      changePercentage: 0,
      type: 'neutral',
      absoluteDifference: toValue - fromValue,
      formula: 'Cannot compute percentage change from an original baseline of 0.',
      steps: ['The starting baseline cannot be 0 because calculating percentage change requires dividing by the initial value.'],
    };
  }
  const difference = toValue - fromValue;
  const changePercentage = (difference / Math.abs(fromValue)) * 100;
  const rounded = Number(changePercentage.toFixed(4));
  const type = rounded > 0 ? 'increase' : rounded < 0 ? 'decrease' : 'neutral';

  return {
    changePercentage: Math.abs(rounded),
    type,
    absoluteDifference: Math.abs(difference),
    formula: `((${toValue} - ${fromValue}) ÷ |${fromValue}|) × 100% = ${rounded}%`,
    steps: [
      `Step 1: Calculate the absolute difference: ${toValue} - ${fromValue} = ${difference}`,
      `Step 2: Divide the difference by the starting value: ${difference} ÷ ${Math.abs(fromValue)} = ${(difference / Math.abs(fromValue)).toFixed(6)}`,
      `Step 3: Multiply by 100: ${(difference / Math.abs(fromValue)).toFixed(6)} × 100 = ${rounded}% (${type})`,
    ],
  };
}

export interface DiscountResult {
  originalPrice: number;
  discountAmount: number;
  priceAfterDiscount: number;
  secondDiscountAmount: number;
  subtotal: number;
  taxAmount: number;
  finalPrice: number;
  totalSaved: number;
  effectiveDiscountPercentage: number;
}

export function calculateDiscount(
  originalPrice: number,
  discountPercent: number,
  secondaryDiscountPercent: number = 0,
  taxPercent: number = 0
): DiscountResult {
  const safePrice = Math.max(0, originalPrice);
  const safeDisc1 = Math.max(0, Math.min(100, discountPercent));
  const safeDisc2 = Math.max(0, Math.min(100, secondaryDiscountPercent));
  const safeTax = Math.max(0, taxPercent);

  // Primary discount
  const discountAmount = (safePrice * safeDisc1) / 100;
  const priceAfterDiscount = safePrice - discountAmount;

  // Secondary stacked discount applied to remainder
  const secondDiscountAmount = (priceAfterDiscount * safeDisc2) / 100;
  const subtotal = priceAfterDiscount - secondDiscountAmount;

  // Tax applied to subtotal
  const taxAmount = (subtotal * safeTax) / 100;
  const finalPrice = subtotal + taxAmount;

  const totalSaved = discountAmount + secondDiscountAmount;
  const effectiveDiscountPercentage = safePrice > 0 ? (totalSaved / safePrice) * 100 : 0;

  return {
    originalPrice: Number(safePrice.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    priceAfterDiscount: Number(priceAfterDiscount.toFixed(2)),
    secondDiscountAmount: Number(secondDiscountAmount.toFixed(2)),
    subtotal: Number(subtotal.toFixed(2)),
    taxAmount: Number(taxAmount.toFixed(2)),
    finalPrice: Number(finalPrice.toFixed(2)),
    totalSaved: Number(totalSaved.toFixed(2)),
    effectiveDiscountPercentage: Number(effectiveDiscountPercentage.toFixed(2)),
  };
}

export interface AgeResult {
  isValid: boolean;
  errorMessage?: string;
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  dayOfWeekBorn: string;
  daysUntilNextBirthday: number;
  nextBirthdayDateString: string;
}

export function calculateAge(birthDateString: string, referenceDateString?: string): AgeResult {
  const birthDate = new Date(birthDateString);
  const refDate = referenceDateString ? new Date(referenceDateString) : new Date();

  if (isNaN(birthDate.getTime())) {
    return {
      isValid: false,
      errorMessage: 'Please select a valid birth date.',
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      totalHours: 0,
      totalMinutes: 0,
      dayOfWeekBorn: '',
      daysUntilNextBirthday: 0,
      nextBirthdayDateString: '',
    };
  }

  // Clear hours/min to compare local calendar dates cleanly
  const birthYear = birthDate.getFullYear();
  const birthMonth = birthDate.getMonth();
  const birthDay = birthDate.getDate();

  const refYear = refDate.getFullYear();
  const refMonth = refDate.getMonth();
  const refDay = refDate.getDate();

  if (birthDate > refDate) {
    return {
      isValid: false,
      errorMessage: 'Date of birth cannot be in the future relative to the reference date.',
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      totalHours: 0,
      totalMinutes: 0,
      dayOfWeekBorn: '',
      daysUntilNextBirthday: 0,
      nextBirthdayDateString: '',
    };
  }

  let years = refYear - birthYear;
  let months = refMonth - birthMonth;
  let days = refDay - birthDay;

  if (days < 0) {
    // Days in previous month
    const previousMonth = new Date(refYear, refMonth, 0);
    days += previousMonth.getDate();
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Total elapsed time
  const diffTimeMs = refDate.getTime() - birthDate.getTime();
  const totalDays = Math.floor(diffTimeMs / (1000 * 60 * 60 * 24));
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  // Day of week born
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayOfWeekBorn = daysOfWeek[birthDate.getDay()];

  // Next birthday calculation
  let nextBirthdayYear = refYear;
  let nextBirthday = new Date(nextBirthdayYear, birthMonth, birthDay);

  if (nextBirthday < refDate) {
    nextBirthdayYear += 1;
    nextBirthday = new Date(nextBirthdayYear, birthMonth, birthDay);
  }

  const msToNext = nextBirthday.getTime() - refDate.getTime();
  const daysUntilNextBirthday = Math.max(0, Math.ceil(msToNext / (1000 * 60 * 60 * 24)));
  const nextBirthdayDateString = nextBirthday.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return {
    isValid: true,
    years,
    months,
    days,
    totalDays,
    totalHours,
    totalMinutes,
    dayOfWeekBorn,
    daysUntilNextBirthday,
    nextBirthdayDateString,
  };
}

export interface AverageResult {
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  min: number;
  max: number;
  range: number;
  standardDeviation: number;
  sortedNumbers: number[];
}

export function parseNumberList(input: string): number[] {
  // Support comma, whitespace, semicolon, tab, newline separated numbers
  const tokens = input
    .replace(/[,;]/g, ' ')
    .trim()
    .split(/\s+/);

  const numbers: number[] = [];
  for (const token of tokens) {
    if (!token) continue;
    const num = Number(token);
    if (!isNaN(num)) {
      numbers.push(num);
    }
  }
  return numbers;
}

export function calculateStatistics(numbers: number[]): AverageResult | null {
  if (numbers.length === 0) return null;

  const count = numbers.length;
  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  const mean = sum / count;

  // Sorted
  const sorted = [...numbers].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const range = max - min;

  // Median
  const mid = Math.floor(count / 2);
  const median = count % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

  // Mode
  const frequencyMap = new Map<number, number>();
  let maxFreq = 0;
  for (const num of numbers) {
    const freq = (frequencyMap.get(num) || 0) + 1;
    frequencyMap.set(num, freq);
    if (freq > maxFreq) maxFreq = freq;
  }

  const modes: number[] = [];
  if (maxFreq > 1) {
    for (const [num, freq] of frequencyMap.entries()) {
      if (freq === maxFreq) modes.push(num);
    }
    modes.sort((a, b) => a - b);
  }

  // Sample Standard Deviation
  let variance = 0;
  if (count > 1) {
    const sumSquares = numbers.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0);
    variance = sumSquares / (count - 1);
  }
  const standardDeviation = Math.sqrt(variance);

  return {
    count,
    sum: Number(sum.toFixed(4)),
    mean: Number(mean.toFixed(4)),
    median: Number(median.toFixed(4)),
    modes,
    min,
    max,
    range: Number(range.toFixed(4)),
    standardDeviation: Number(standardDeviation.toFixed(4)),
    sortedNumbers: sorted,
  };
}

export interface ProfitMarginResult {
  cost: number;
  revenue: number;
  grossProfit: number;
  marginPercent: number;
  markupPercent: number;
  isProfit: boolean;
  isValid: boolean;
  errorMessage?: string;
}

export function calculateProfitMarginFromRevenue(cost: number, revenue: number): ProfitMarginResult {
  if (cost < 0 || revenue < 0) {
    return {
      cost,
      revenue,
      grossProfit: 0,
      marginPercent: 0,
      markupPercent: 0,
      isProfit: false,
      isValid: false,
      errorMessage: 'Cost and Selling Price must be zero or positive numbers.',
    };
  }

  const grossProfit = revenue - cost;
  const isProfit = grossProfit >= 0;

  // Margin = (Gross Profit / Revenue) * 100
  const marginPercent = revenue > 0 ? (grossProfit / revenue) * 100 : 0;

  // Markup = (Gross Profit / Cost) * 100
  const markupPercent = cost > 0 ? (grossProfit / cost) * 100 : 0;

  return {
    cost: Number(cost.toFixed(2)),
    revenue: Number(revenue.toFixed(2)),
    grossProfit: Number(grossProfit.toFixed(2)),
    marginPercent: Number(marginPercent.toFixed(2)),
    markupPercent: Number(markupPercent.toFixed(2)),
    isProfit,
    isValid: true,
  };
}

export function calculateSellingPriceFromMargin(cost: number, desiredMarginPercent: number): { targetPrice: number; grossProfit: number; markupPercent: number; isValid: boolean; errorMessage?: string } {
  if (desiredMarginPercent >= 100) {
    return {
      targetPrice: 0,
      grossProfit: 0,
      markupPercent: 0,
      isValid: false,
      errorMessage: 'Desired profit margin cannot be 100% or greater (selling price would approach infinity).',
    };
  }
  if (desiredMarginPercent < 0 || cost < 0) {
    return {
      targetPrice: 0,
      grossProfit: 0,
      markupPercent: 0,
      isValid: false,
      errorMessage: 'Values must be non-negative.',
    };
  }

  // Formula: Selling Price = Cost / (1 - (Margin / 100))
  const targetPrice = cost / (1 - desiredMarginPercent / 100);
  const grossProfit = targetPrice - cost;
  const markupPercent = cost > 0 ? (grossProfit / cost) * 100 : 0;

  return {
    targetPrice: Number(targetPrice.toFixed(2)),
    grossProfit: Number(grossProfit.toFixed(2)),
    markupPercent: Number(markupPercent.toFixed(2)),
    isValid: true,
  };
}
