import React, { useEffect } from 'react';
import { useAdmin } from '../context/AdminContext';

/**
 * Google AdSense Compliant AdSlot Component
 * - AdSense Policy Compliant: Strict "Advertisement" label
 * - Zero CLS: Pre-allocated min-heights (90px for horizontal, 250px for rectangle/sidebar)
 * - Safe Distance: Generous my-6 margin to prevent accidental clicks
 * - Route Suppression: Zero ads on Cooking Mode, Login, Admin, and Error pages
 */
export default function AdSlot({
  position = 'below-content',
  placement,
  className = ''
}) {
  const { adsenseConfig } = useAdmin();
  const effectivePosition = placement || position;

  // Check current hash route to suppress ads on prohibited pages
  const currentHash = typeof window !== 'undefined' ? window.location.hash || '' : '';
  const isRestrictedRoute = 
    currentHash.includes('/cooking-mode') ||
    currentHash.includes('/login') ||
    currentHash.includes('/zaayka-control-786') ||
    currentHash.includes('/admin') ||
    currentHash.includes('/404');

  if (isRestrictedRoute) return null;
  if (!adsenseConfig?.enabled) return null;

  // Toggle checks based on admin preferences
  if (effectivePosition === 'header' && adsenseConfig.headerBanner === false) return null;
  if ((effectivePosition === 'below-content' || effectivePosition === 'inFeed') && adsenseConfig.inFeedAds === false) return null;
  if (effectivePosition === 'footer' && adsenseConfig.recipeFooter === false) return null;

  const isSidebar = effectivePosition === 'sidebar';
  const minHeightClass = isSidebar ? 'min-h-[250px]' : 'min-h-[90px]';

  return (
    <aside
      aria-label="Sponsored Advertisement"
      className={`w-full my-6 flex flex-col items-center justify-center transition-all ${className}`}
    >
      {/* Policy Required Label: "Advertisement" */}
      <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-600 dark:text-neutral-300 mb-1.5 select-none">
        Advertisement
      </span>

      <div
        className={`w-full ${minHeightClass} rounded-2xl bg-neutral-50/80 dark:bg-neutral-900/60 border border-neutral-200/70 dark:border-neutral-800/80 p-3 sm:p-4 flex flex-col items-center justify-center text-center overflow-hidden transition-all`}
      >
        {/* Placeholder / AdSense Render Area */}
        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 py-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/70 dark:bg-orange-950/40 text-[#C2410C] dark:text-orange-400 text-[11px] font-bold">
            <span>✨ Zaayka Partner Kitchens & Artisans</span>
          </div>
          <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 max-w-md">
            Pure Desi Gir Cow Bilona Ghee & Organic Stone-Ground Whole Spices
          </p>
          <span className="text-[10px] text-neutral-600 dark:text-neutral-300">
            Support authentic Indian home cooking traditions
          </span>
        </div>
      </div>
    </aside>
  );
}
