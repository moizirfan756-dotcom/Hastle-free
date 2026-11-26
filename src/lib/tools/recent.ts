import { ToolItem } from '../../types';
import { getToolBySlug } from './registry';

export const RECENT_TOOLS_STORAGE_KEY = 'hastlefree_recent_tools';
export const MAX_RECENT_TOOLS = 3;

/**
 * Retrieves the last accessed tools from localStorage (up to 3).
 */
export function getRecentTools(): ToolItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(RECENT_TOOLS_STORAGE_KEY);
    if (!raw) return [];
    const slugs: string[] = JSON.parse(raw);
    if (!Array.isArray(slugs)) return [];

    return slugs
      .map((slug) => getToolBySlug(slug))
      .filter((tool): tool is ToolItem => Boolean(tool && tool.status === 'active'))
      .slice(0, MAX_RECENT_TOOLS);
  } catch (e) {
    console.warn('Failed to parse recent tools from localStorage', e);
    return [];
  }
}

/**
 * Records a tool slug into the recent tools history in localStorage.
 * Deduplicates and keeps the most recent 3 items at the front.
 */
export function recordRecentTool(slug: string): void {
  if (typeof window === 'undefined' || !slug) return;
  try {
    const tool = getToolBySlug(slug);
    if (!tool || tool.status !== 'active') return;

    const raw = localStorage.getItem(RECENT_TOOLS_STORAGE_KEY);
    const slugs: string[] = raw ? JSON.parse(raw) : [];

    // Filter out if already present, then prepend
    const updated = [slug, ...slugs.filter((s) => s !== slug)].slice(0, MAX_RECENT_TOOLS);
    localStorage.setItem(RECENT_TOOLS_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save recent tool to localStorage', e);
  }
}

/**
 * Clears the recent tools history from localStorage.
 */
export function clearRecentTools(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(RECENT_TOOLS_STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear recent tools', e);
  }
}
