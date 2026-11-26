export type RatingValue = 1 | 2 | 3 | 4 | 5;

export interface ToolRatingDistribution {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
}

export interface ToolRatingSummary {
  slug: string;
  averageRating: number;
  totalRatings: number;
  distribution: ToolRatingDistribution;
}

export interface UserToolRating {
  rating: RatingValue;
  comment?: string;
  updatedAt: string;
}

export const USER_RATINGS_STORAGE_KEY = 'hastlefree_tool_ratings';
export const SUMMARY_RATINGS_STORAGE_KEY = 'hastlefree_tool_rating_summaries';

export function createEmptySummary(slug: string): ToolRatingSummary {
  return {
    slug,
    averageRating: 0,
    totalRatings: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  };
}

export function isValidRating(value: unknown): value is RatingValue {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5;
}

export function computeAverageFromDistribution(dist: ToolRatingDistribution): {
  averageRating: number;
  totalRatings: number;
} {
  const totalRatings = dist[1] + dist[2] + dist[3] + dist[4] + dist[5];
  if (totalRatings === 0) {
    return { averageRating: 0, totalRatings: 0 };
  }
  const weightedSum =
    dist[1] * 1 + dist[2] * 2 + dist[3] * 3 + dist[4] * 4 + dist[5] * 5;
  const averageRating = Math.round((weightedSum / totalRatings) * 10) / 10;
  return { averageRating, totalRatings };
}

/**
 * Pure deterministic update for rating distribution when a user submits or changes a vote.
 */
export function computeUpdatedSummary(
  current: ToolRatingSummary,
  newRating: RatingValue,
  previousRating?: RatingValue | null
): ToolRatingSummary {
  const nextDist: ToolRatingDistribution = { ...current.distribution };

  if (previousRating && isValidRating(previousRating) && nextDist[previousRating] > 0) {
    nextDist[previousRating] -= 1;
  }
  nextDist[newRating] += 1;

  const { averageRating, totalRatings } = computeAverageFromDistribution(nextDist);
  return {
    slug: current.slug,
    averageRating,
    totalRatings,
    distribution: nextDist,
  };
}

function readLocalStorageMap<T>(key: string): Record<string, T> {
  if (typeof window === 'undefined' || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalStorageMap<T>(key: string, map: Record<string, T>): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getUserToolRating(slug: string): UserToolRating | null {
  const map = readLocalStorageMap<UserToolRating>(USER_RATINGS_STORAGE_KEY);
  const entry = map[slug];
  if (!entry || !isValidRating(entry.rating)) return null;
  return entry;
}

export function saveUserToolRating(
  slug: string,
  rating: RatingValue,
  comment?: string
): UserToolRating {
  const map = readLocalStorageMap<UserToolRating>(USER_RATINGS_STORAGE_KEY);
  const sanitizedComment = typeof comment === 'string' ? comment.trim().slice(0, 300) : undefined;
  const entry: UserToolRating = {
    rating,
    comment: sanitizedComment || undefined,
    updatedAt: new Date().toISOString(),
  };
  map[slug] = entry;
  writeLocalStorageMap(USER_RATINGS_STORAGE_KEY, map);
  return entry;
}

export function getLocalCachedSummary(slug: string): ToolRatingSummary {
  const map = readLocalStorageMap<ToolRatingSummary>(SUMMARY_RATINGS_STORAGE_KEY);
  const cached = map[slug];
  if (
    cached &&
    cached.distribution &&
    typeof cached.totalRatings === 'number' &&
    typeof cached.averageRating === 'number'
  ) {
    return cached;
  }
  return createEmptySummary(slug);
}

export function saveLocalCachedSummary(summary: ToolRatingSummary): void {
  const map = readLocalStorageMap<ToolRatingSummary>(SUMMARY_RATINGS_STORAGE_KEY);
  map[summary.slug] = summary;
  writeLocalStorageMap(SUMMARY_RATINGS_STORAGE_KEY, map);
}

export async function fetchToolRatingSummary(slug: string): Promise<ToolRatingSummary> {
  const localFallback = getLocalCachedSummary(slug);
  if (typeof fetch === 'undefined') {
    return localFallback;
  }

  try {
    const res = await fetch(`/api/ratings/${encodeURIComponent(slug)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return localFallback;
    const data = (await res.json()) as ToolRatingSummary;
    if (data && data.slug === slug && data.distribution) {
      saveLocalCachedSummary(data);
      return data;
    }
    return localFallback;
  } catch {
    return localFallback;
  }
}

export async function submitToolRating(
  slug: string,
  rating: RatingValue,
  comment?: string
): Promise<{
  summary: ToolRatingSummary;
  userRating: UserToolRating;
  syncedWithServer: boolean;
}> {
  const existing = getUserToolRating(slug);
  const previousRating = existing?.rating;
  const resolvedComment = comment !== undefined ? comment : existing?.comment;
  const userRating = saveUserToolRating(slug, rating, resolvedComment);

  const currentLocal = getLocalCachedSummary(slug);
  const optimisticSummary = computeUpdatedSummary(currentLocal, rating, previousRating);
  saveLocalCachedSummary(optimisticSummary);

  if (typeof fetch === 'undefined') {
    return { summary: optimisticSummary, userRating, syncedWithServer: false };
  }

  try {
    const res = await fetch(`/api/ratings/${encodeURIComponent(slug)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rating,
        previousRating,
        comment: userRating.comment,
      }),
    });

    if (!res.ok) {
      return { summary: optimisticSummary, userRating, syncedWithServer: false };
    }

    const serverSummary = (await res.json()) as ToolRatingSummary;
    if (serverSummary && serverSummary.distribution) {
      saveLocalCachedSummary(serverSummary);
      return { summary: serverSummary, userRating, syncedWithServer: true };
    }

    return { summary: optimisticSummary, userRating, syncedWithServer: false };
  } catch {
    return { summary: optimisticSummary, userRating, syncedWithServer: false };
  }
}
