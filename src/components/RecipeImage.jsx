import React, { useState } from 'react';
import { ZaaykaEmblem } from './ZaaykaLogo';

// Only recipes with a verified local photo file (image-restore Step 2).
// Slugs whose wrong/duplicate photos were deleted in 048a98f are NOT listed:
// they use labelled SVG thumbnails from /images/thumbnails/ instead.
const LOCAL_WEBP_SLUGS = new Set([
  'besan-ladoo',
  'butter-chicken',
  'crispy-samosa',
  'hyderabadi-dum-biryani',
  'mawa-gujiya',
  'mix-veg-sabzi',
  'paneer-butter-masala'
]);

/**
 * Reusable RecipeImage Component with Branded Zaayka Fallback
 * Automatically serves responsive AVIF/WebP via Unsplash CDN with cropped aspect ratios,
 * explicit dimensions (zero CLS), and local WebP/branded fallback.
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
              {alt || 'Indian dish'}
            </span>
          </div>
        </div>

        {/* Decorative subtle background pattern */}
        <div className="absolute inset-0 bg-radial from-orange-200/20 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  // Ensure modern format delivery (AVIF/WebP via auto=format) and responsive cropped sizing
  let optimizedSrc = src;
  let srcSet = undefined;
  let sizes = undefined;

  if (src && src.includes('images.unsplash.com')) {
    const cleanUrl = src.split('?')[0];
    if (priority) {
      // Hero / LCP card: cropped 16:10 AVIF/WebP matching SSR preload & prerendered HTML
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
      // Below-the-fold grid cards: compact mobile-first 400w/600w cropped AVIF/WebP
      optimizedSrc = `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=70`;
      srcSet = [
        `${cleanUrl}?w=400&h=250&auto=format&fit=crop&q=70 400w`,
        `${cleanUrl}?w=600&h=375&auto=format&fit=crop&q=70 600w`,
        `${cleanUrl}?w=800&h=500&auto=format&fit=crop&q=72 800w`
      ].join(', ');
      sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px';
    }
  } else if (!priority && src && src.startsWith('/images/recipes/') && src.endsWith('.webp')) {
    // Local verified photos: 400w card variant beside the 800w page file.
    const cardSrc = src.replace(/\.webp$/, '-card.webp');
    srcSet = `${cardSrc} 400w, ${src} 800w`;
    sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 400px';
  }

  const hasLocalWebp = Boolean(slug && LOCAL_WEBP_SLUGS.has(slug));
  const currentSrc = useLocalFallback && hasLocalWebp ? `/images/recipes/${slug}.webp` : optimizedSrc;

  const handleImageError = () => {
    if (!useLocalFallback && hasLocalWebp) {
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
        width={width || (priority ? 750 : 400)}
        height={height || (priority ? 469 : 250)}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority={priority ? 'high' : 'auto'}
        onLoad={() => setIsLoaded(true)}
        onError={handleImageError}
        className={`${className} transition-opacity duration-300 ${isLoaded || priority ? 'opacity-100' : 'opacity-80'}`}
      />
    </div>
  );
}
