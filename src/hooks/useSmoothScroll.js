import { useEffect } from 'react';

/**
 * Site-wide smooth scrolling with Lenis.
 * - Loaded on idle so it never blocks first paint.
 * - Automatically disabled for `prefers-reduced-motion` users.
 * - Uses native scrollTop under the hood, so anchor links,
 *   IntersectionObserver and GSAP ScrollTrigger keep working.
 */
export default function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return undefined;

    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (media?.matches) return undefined;

    let lenis = null;
    let frame = 0;
    let cancelled = false;
    let idleHandle = null;
    let timerHandle = null;

    const start = async () => {
      try {
        const mod = await import('lenis');
        if (cancelled) return;
        const Lenis = mod.default || mod.Lenis;
        if (!Lenis) return;

        lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          syncTouch: false,
          touchMultiplier: 1.35,
          wheelMultiplier: 1,
          exponential: false,
        });

        const loop = (time) => {
          lenis.raf(time);
          frame = window.requestAnimationFrame(loop);
        };
        frame = window.requestAnimationFrame(loop);

        const root = document.documentElement;
        root.classList.add('lenis', 'lenis-smooth');
      } catch (error) {
        console.warn('Zaayka smooth scroll unavailable:', error);
      }
    };

    if ('requestIdleCallback' in window) {
      idleHandle = window.requestIdleCallback(start, { timeout: 2200 });
    } else {
      timerHandle = window.setTimeout(start, 900);
    }

    return () => {
      cancelled = true;
      if (idleHandle !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) window.clearTimeout(timerHandle);
      if (frame) window.cancelAnimationFrame(frame);
      const root = document.documentElement;
      root.classList.remove('lenis', 'lenis-smooth');
      lenis?.destroy?.();
      lenis = null;
    };
  }, [enabled]);
}
