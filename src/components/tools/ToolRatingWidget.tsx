import React, { useState, useEffect } from 'react';
import { Star, Check } from 'lucide-react';
import { useLanguage } from '../../lib/i18n/LanguageContext';
import { useToast } from '../common/Toast';
import {
  RatingValue,
  ToolRatingSummary,
  createEmptySummary,
  fetchToolRatingSummary,
  getUserToolRating,
  submitToolRating,
} from '../../lib/tools/ratings';

interface ToolRatingWidgetProps {
  toolSlug: string;
  toolName: string;
}

const STARS: RatingValue[] = [1, 2, 3, 4, 5];

export const ToolRatingWidget: React.FC<ToolRatingWidgetProps> = ({
  toolSlug,
  toolName,
}) => {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const r = t.toolRating;

  const [selectedRating, setSelectedRating] = useState<RatingValue | null>(null);
  const [hoveredRating, setHoveredRating] = useState<RatingValue | null>(null);
  const [comment, setComment] = useState<string>('');
  const [savedComment, setSavedComment] = useState<string>('');
  const [summary, setSummary] = useState<ToolRatingSummary>(() =>
    createEmptySummary(toolSlug)
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const existing = getUserToolRating(toolSlug);
    setSelectedRating(existing?.rating ?? null);
    setComment(existing?.comment ?? '');
    setSavedComment(existing?.comment ?? '');
    setHoveredRating(null);
    setIsLoading(true);

    fetchToolRatingSummary(toolSlug).then((data) => {
      if (!active) return;
      setSummary(data);
      setIsLoading(false);
    });

    return () => {
      active = false;
    };
  }, [toolSlug]);

  const activeDisplayRating = hoveredRating ?? selectedRating ?? 0;

  const handleSelectStar = async (star: RatingValue) => {
    if (isSubmitting) return;
    setSelectedRating(star);
    setIsSubmitting(true);

    try {
      const result = await submitToolRating(toolSlug, star, comment);
      setSummary(result.summary);
      showToast(r.toastSubmitted(star), 'success');
    } catch {
      showToast(r.toastError, 'info');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRating || isSubmitting) return;
    setIsSubmitting(true);

    try {
      const result = await submitToolRating(toolSlug, selectedRating, comment);
      setSummary(result.summary);
      setSavedComment(comment.trim());
      showToast(r.toastCommentSaved, 'success');
    } catch {
      showToast(r.toastError, 'info');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, star: RatingValue) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(5, star + 1) as RatingValue;
      handleSelectStar(next);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      const prev = Math.max(1, star - 1) as RatingValue;
      handleSelectStar(prev);
    }
  };

  return (
    <section
      aria-label={r.heading(toolName)}
      className="mt-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        {/* Left: Interactive 5-Star Rating Control */}
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {r.heading(toolName)}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {r.subtitle}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <div
              role="radiogroup"
              aria-label={r.ratePrompt}
              className="inline-flex items-center gap-1"
              onMouseLeave={() => setHoveredRating(null)}
            >
              {STARS.map((star) => {
                const isFilled = star <= activeDisplayRating;
                const isChecked = selectedRating === star;
                const label = r.labels[star - 1];

                return (
                  <button
                    key={star}
                    type="button"
                    role="radio"
                    aria-checked={isChecked}
                    aria-label={r.starAriaLabel(star, label)}
                    title={`${star}/5 — ${label}`}
                    disabled={isSubmitting}
                    onMouseEnter={() => setHoveredRating(star)}
                    onClick={() => handleSelectStar(star)}
                    onKeyDown={(e) => handleKeyDown(e, star)}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg transition-transform duration-150 hover:scale-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-indigo-500 cursor-pointer disabled:opacity-60"
                  >
                    <Star
                      className={`w-6 h-6 transition-colors duration-150 ${
                        isFilled
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-slate-600 hover:text-amber-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-slate-700 dark:text-slate-300 min-h-[20px] flex items-center gap-1.5">
              {hoveredRating ? (
                <span>
                  {hoveredRating}/5 · {r.labels[hoveredRating - 1]}
                </span>
              ) : selectedRating ? (
                <span className="text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {r.yourRating(selectedRating)} · {r.labels[selectedRating - 1]}
                  </span>
                </span>
              ) : (
                <span className="text-slate-500 dark:text-slate-400">{r.ratePrompt}</span>
              )}
            </span>
          </div>
        </div>

        {/* Right: Community Aggregate Summary (Zero-Pill Clean Metadata) */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 md:pt-0 md:border-t-0 md:border-l md:pl-6 shrink-0">
          {isLoading ? (
            <span className="text-xs text-slate-400">{r.loading}</span>
          ) : summary.totalRatings > 0 ? (
            <div className="flex items-baseline gap-2.5">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400 shrink-0 self-center" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                  {summary.averageRating.toFixed(1)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {r.averageOutOfFive}
                </span>
              </div>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 font-mono tabular-nums">
                {r.ratingCount(summary.totalRatings)}
              </span>
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {r.noRatingsYet}
            </p>
          )}
          {selectedRating && (
            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
              {r.updateRatingHint}
            </p>
          )}
        </div>
      </div>

      {/* Optional Performance Note Form once user selects a star */}
      {selectedRating !== null && (
        <form
          onSubmit={handleSaveComment}
          className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5"
        >
          <label
            htmlFor={`rating-comment-${toolSlug}`}
            className="block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            {r.commentLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id={`rating-comment-${toolSlug}`}
              type="text"
              maxLength={300}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={r.commentPlaceholder}
              className="flex-1 px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={isSubmitting || !comment.trim() || comment.trim() === savedComment}
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              {r.submitCommentBtn}
            </button>
          </div>
        </form>
      )}
    </section>
  );
};
