import React, { useState, useEffect } from 'react';
import { ZaaykaEmblem } from './ZaaykaLogo';

/**
 * Reusable RecipeImage Component with Branded Zaayka Fallback
 * Automatically serves responsive AVIF/WebP or self-hosted WebP assets with cropped aspect ratios,
 * explicit dimensions (zero CLS), and automatic local WebP recovery before showing placeholder.
 */
export default function RecipeImage({
  src,
  alt = 'Indian dish',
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
  const [useLocalFallback, setUseLocalFallback] = useState(false);

  // Clear stale error/loading flags whenever recipe image prop updates
  useEffect(() => {
    setHasError(false);
    setUseLocalFallback(false);
    setIsLoaded(false);
  }, [src, slug]);

  const effectiveSrc = src || (slug ? `/images/recipes/${slug}.webp` : '');

  // If no source or error even after local fallback, render branded soft-peach placeholder
  if (!effectiveSrc || hasError) {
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
              {alt || 'Indian dish'}
            </span>
          </div>
        </div>

        {/* Decorative subtle background pattern */}
        <div className="absolute inset-0 bg-radial from-orange-200/20 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  // Ensure modern format delivery (WebP/AVIF) and responsive cropped sizing
  let optimizedSrc = effectiveSrc;
  let srcSet = undefined;
  let sizes = undefined;

  if (effectiveSrc.includes('images.unsplash.com')) {
    const cleanUrl = effectiveSrc.split('?')[0];
    if (priority) {
      optimizedSrc = `${cleanUrl}?w=750&h=469&auto=format&fit=crop&q=75`;
      srcSet = [
        `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=72 400w`,
        `${cleanUrl}?w=600&h=375&auto=format&fit=crop&q=74 600w`,
        `${cleanUrl}?w=750&h=469&auto=format&fit=crop&q=75 750w`,
        `${cleanUrl}?w=900&h=563&auto=format&fit=crop&q=75 900w`,
        `${cleanUrl}?w=1200&h=750&auto=format&fit=crop&q=78 1200w`
      ].join(', ');
      sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 750px';
    } else {
      optimizedSrc = `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=70`;
      srcSet = [
        `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=70 400w`,
        `${cleanUrl}?w=600&h=375&auto=format&fit=crop&q=70 600w`,
        `${cleanUrl}?w=800&h=500&auto=format&fit=crop&q=72 800w`
      ].join(', ');
      sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px';
    }
  } else if (effectiveSrc.startsWith('/images/recipes/') && effectiveSrc.endsWith('.webp') && !effectiveSrc.includes('-card')) {
    const cardSrc = effectiveSrc.replace(/\.webp$/, '-card.webp');
    srcSet = `${cardSrc} 400w, ${effectiveSrc} 800w`;
    sizes = priority
      ? '(max-width: 640px) 92vw, (max-width: 1024px) 52vw, 480px'
      : '(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 400px';
  }

  const localSlugWebp = slug ? `/images/recipes/${slug}.webp` : effectiveSrc;
  const currentSrc = useLocalFallback ? localSlugWebp : optimizedSrc;

  const handleImageError = () => {
    if (!useLocalFallback && (slug || srcSet)) {
      setUseLocalFallback(true);
    } else {
      setHasError(true);
    }
  };

  return (
    <div className={`relative overflow-hidden ${containerClassName}`} onClick={onClick}>
      <img
        src={currentSrc}
        srcSet={useLocalFallback ? undefined : srcSet}
        sizes={useLocalFallback ? undefined : sizes}
        alt={alt}
        width={width || (priority ? 480 : 400)}
        height={height || (priority ? 600 : 250)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={handleImageError}
        className={`${className} ${priority ? '' : `transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-80'}`}`}
      />
    </div>
  );
}
