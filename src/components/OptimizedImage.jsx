import React, { useState, useEffect } from 'react';

/**
 * Reusable OptimizedImage component for Zaayka (zaayka.in)
 * - Zero CLS: Enforces explicit aspect ratio (default aspect-[16/10])
 * - Core Web Vitals: loading="lazy", decoding="async", fetchpriority="high" for hero
 * - Automatic error fallback to branded Zaayka food placeholder
 * - Clean, factual alt text (no keyword stuffing)
 */
export default function OptimizedImage({
  src,
  alt = 'Indian dish',
  className = '',
  aspectRatio = 'aspect-[16/10]',
  priority = false,
  fallbackSrc = '/zaayka-logo.webp',
  objectFit = 'object-cover',
  width,
  height,
  ...rest
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  // Fallback image url if source is missing or broken
  const displaySrc = hasError || !src ? fallbackSrc : src;

  // Clean, factual alt text — use what was provided, no appended keywords.
  const safeAlt = (typeof alt === 'string' && alt.trim()) ? alt.trim() : 'Indian dish';

  // Responsive srcSet (cropped 16:10 AVIF/WebP via Unsplash CDN)
  let optimizedSrc = displaySrc;
  let srcSet = undefined;
  let sizes = undefined;
  if (displaySrc && displaySrc.includes('images.unsplash.com')) {
    const cleanUrl = displaySrc.split('?')[0];
    optimizedSrc = priority
      ? `${cleanUrl}?w=750&h=469&auto=format&fit=crop&q=75`
      : `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=70`;
    srcSet = [
      `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=70 400w`,
      `${cleanUrl}?w=600&h=375&auto=format&fit=crop&q=72 600w`,
      `${cleanUrl}?w=800&h=500&auto=format&fit=crop&q=75 800w`,
      `${cleanUrl}?w=1200&h=750&auto=format&fit=crop&q=78 1200w`
    ].join(', ');
    sizes = priority
      ? '(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 750px'
      : '(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 480px';
  } else if (displaySrc && displaySrc.startsWith('/images/recipes/') && displaySrc.endsWith('.webp') && !displaySrc.includes('-card')) {
    // Local verified photos ship a 400w card variant beside the 800w page file.
    const cardSrc = displaySrc.replace(/\.webp$/, '-card.webp');
    srcSet = `${cardSrc} 400w, ${displaySrc} 800w`;
    sizes = priority ? '100vw' : '(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 400px';
  }

  return (
    <div className={`relative overflow-hidden bg-[#FDF8F2] dark:bg-stone-800 ${aspectRatio} ${className}`}>
      {/* Warm skeleton placeholder while loading (only for non-LCP images) */}
      {!priority && !isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50 dark:from-stone-800 dark:via-stone-700 dark:to-stone-800" />
      )}

      <img
        src={optimizedSrc}
        srcSet={srcSet}
        sizes={sizes}
        alt={safeAlt}
        width={width || (priority ? 750 : 480)}
        height={height || (priority ? 469 : 300)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
        }}
        className={`w-full h-full ${objectFit} ${
          priority ? '' : `transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`
        }`}
        {...rest}
      />
    </div>
  );
}
