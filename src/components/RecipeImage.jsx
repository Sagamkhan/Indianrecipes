import React, { useState } from 'react';
import { ZaaykaEmblem } from './ZaaykaLogo';

/**
 * Reusable RecipeImage Component with Branded Zaayka Fallback
 * Automatically prevents broken images or collapsed layout cards
 * by rendering a warm soft-peach card with the official Zaayka emblem.
 */
export default function RecipeImage({
  src,
  alt = 'Zaayka Recipe',
  className = 'w-full h-full object-cover',
  containerClassName = '',
  aspectRatio = 'aspect-[16/9]',
  showBadge = true,
  priority = false,
  width,
  height,
  slug,
  onClick
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [triedFallback, setTriedFallback] = useState(false);

  // If no source or error, render branded soft-peach placeholder
  if (!src || hasError) {
    return (
      <div 
        onClick={onClick}
        className={`w-full h-full min-h-[140px] bg-[#FCEEE3] dark:bg-[#251D18] border border-orange-200/50 dark:border-neutral-800 flex flex-col items-center justify-center p-4 text-center select-none overflow-hidden relative ${aspectRatio} ${containerClassName}`}
      >
        <div className="flex flex-col items-center justify-center space-y-2 z-10 animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-white dark:bg-[#1E1E1E] p-1.5 shadow-xs border border-orange-200/80 dark:border-neutral-700 flex items-center justify-center">
            <ZaaykaEmblem className="w-8 h-8" />
          </div>
          <div className="space-y-0.5">
            <span className="text-xs font-black text-[#C2410C] dark:text-orange-400 tracking-tight block">
              Zaayka
            </span>
            <span className="text-[10px] font-bold text-neutral-600 dark:text-neutral-300 block line-clamp-1 max-w-[180px]">
              {alt || 'Authentic Indian Recipe'}
            </span>
          </div>
        </div>

        {/* Decorative subtle background pattern */}
        <div className="absolute inset-0 bg-radial from-orange-200/20 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  // Ensure modern format delivery (WebP/AVIF) and responsive sizing from Unsplash CDN
  let optimizedSrc = src;
  let srcSet = undefined;
  let sizes = undefined;

  if (src && src.includes('images.unsplash.com')) {
    const cleanUrl = src.split('?')[0];
    if (priority) {
      // Hero / LCP card: w=750, q=72, eager, sync, high fetchpriority + 1200w for Google Discover
      optimizedSrc = `${cleanUrl}?w=750&auto=format&fit=crop&q=72`;
      srcSet = `${cleanUrl}?w=400&auto=format&fit=crop&q=72 400w, ${cleanUrl}?w=600&auto=format&fit=crop&q=72 600w, ${cleanUrl}?w=750&auto=format&fit=crop&q=72 750w, ${cleanUrl}?w=900&auto=format&fit=crop&q=72 900w, ${cleanUrl}?w=1200&auto=format&fit=crop&q=75 1200w`;
      sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 1200px";
    } else {
      // Secondary grid cards: w=600, q=70, lazy, async
      optimizedSrc = `${cleanUrl}?w=600&auto=format&fit=crop&q=70`;
      srcSet = `${cleanUrl}?w=400&auto=format&fit=crop&q=70 400w, ${cleanUrl}?w=600&auto=format&fit=crop&q=70 600w, ${cleanUrl}?w=800&auto=format&fit=crop&q=70 800w`;
      sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px";
    }
  }

  // Prefer self-hosted high-resolution WebP asset if slug is provided
  const selfHostedWebp = slug ? `/images/recipes/${slug}.webp` : null;
  const isUsingSelfHosted = Boolean(selfHostedWebp && !triedFallback);
  const currentSrc = isUsingSelfHosted ? selfHostedWebp : optimizedSrc;

  const handleImageError = () => {
    if (isUsingSelfHosted) {
      // Gracefully fall back to optimized CDN image
      setTriedFallback(true);
    } else {
      setHasError(true);
    }
  };

  return (
    <div className={`relative overflow-hidden ${containerClassName}`} onClick={onClick}>
      <img
        src={currentSrc}
        srcSet={isUsingSelfHosted ? undefined : srcSet}
        sizes={isUsingSelfHosted ? undefined : sizes}
        alt={alt}
        width={width || (priority ? 750 : 600)}
        height={height || (priority ? 560 : 400)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={handleImageError}
        className={`${className} transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-80'}`}
      />
    </div>
  );
}
