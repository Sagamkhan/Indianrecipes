import React, { useState } from 'react';

/**
 * Reusable OptimizedImage component for Zaayka (zaayka.in)
 * - Zero CLS: Enforces explicit aspect ratio (default aspect-[16/10])
 * - Core Web Vitals: loading="lazy", decoding="async", fetchpriority="high" for hero
 * - Automatic error fallback to branded Zaayka food placeholder
 * - Keyword-rich SEO alt text enforcement
 */
export default function OptimizedImage({
  src,
  alt = 'Authentic Indian Recipe | Zaayka',
  className = '',
  aspectRatio = 'aspect-[16/10]',
  priority = false,
  fallbackSrc = '/zaayka-logo.png',
  objectFit = 'object-cover',
  ...rest
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Fallback image url if source is missing or broken
  const displaySrc = hasError || !src ? fallbackSrc : src;

  // Clean, SEO-rich alt text
  const safeAlt = (alt && typeof alt === 'string' && alt.toLowerCase().includes('zaayka'))
    ? alt
    : `${alt || 'Authentic Indian Dish'} — Authentic Indian Recipe | Zaayka`;

  return (
    <div className={`relative overflow-hidden bg-[#FDF8F2] dark:bg-stone-800 ${aspectRatio} ${className}`}>
      {/* Warm skeleton placeholder while loading */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 dark:from-stone-800 dark:via-stone-700 dark:to-stone-800 animate-pulse" />
      )}

      <img
        src={displaySrc}
        alt={safeAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
        }}
        className={`w-full h-full ${objectFit} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
}
