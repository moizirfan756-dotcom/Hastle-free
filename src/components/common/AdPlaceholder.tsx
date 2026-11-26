import React from 'react';

interface AdPlaceholderProps {
  slotId?: string;
  className?: string;
  format?: 'banner' | 'rectangle';
}

/**
 * Advertising slot prepared for future monetization (Google AdSense / ethical network).
 * Disabled by default to respect user experience and zero-cost operation.
 * Renders cleanly without broken frames or fake ads when no active client ID is supplied.
 */
export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({
  className = '',
}) => {
  // Configured via environment variable when site is approved for monetization
  const isAdConfigured = false;

  if (!isAdConfigured) {
    // When ads are unconfigured, return null to avoid unnecessary whitespace or layout shifts
    return null;
  }

  return (
    <div className={`w-full overflow-hidden my-6 flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-xs text-slate-400 ${className}`}>
      <span className="text-[10px] tracking-wider uppercase mb-1">Advertisement</span>
      <div className="w-full max-w-[728px] h-[90px] flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-700 rounded text-slate-500">
        Ad Slot
      </div>
    </div>
  );
};
