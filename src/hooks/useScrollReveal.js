import { useEffect } from 'react';

/**
 * GSAP ScrollTrigger powered reveal for any element marked with `data-reveal`.
 * The heavy GSAP chunks are imported lazily; if anything fails the elements
 * are made visible again so content is never hidden.
 *
 * Optional attributes:
 *   data-reveal="left" | "right" | "zoom" | "up" (default)
 *   data-reveal-delay="0.15"
 */
export default function useScrollReveal(deps = []) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduce) return undefined;

    const root = document.documentElement;
    let ctx = null;
    let cancelled = false;
    let idleHandle = null;
    let timerHandle = null;

    const run = async () => {
      try {
        const [gsapModule, stModule] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
        ]);
        if (cancelled) return;

        const gsap = gsapModule.gsap || gsapModule.default;
        const ScrollTrigger = stModule.ScrollTrigger || stModule.default;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.utils.toArray('[data-reveal]').forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.95) return;

            const kind = el.getAttribute('data-reveal') || 'up';
            const delay = parseFloat(el.getAttribute('data-reveal-delay') || '0') || 0;
            const from = { opacity: 0, y: 24, x: 0, scale: 1 };
            if (kind === 'left') {
              from.x = -28;
              from.y = 0;
            } else if (kind === 'right') {
              from.x = 28;
              from.y = 0;
            } else if (kind === 'zoom') {
              from.scale = 0.96;
              from.y = 14;
            }

            gsap.fromTo(
              el,
              from,
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.7,
                delay,
                ease: 'power3.out',
                overwrite: 'auto',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 92%',
                  once: true,
                },
              }
            );
          });
        });

        requestAnimationFrame(() => ScrollTrigger.refresh());
      } catch (error) {
        console.warn('Zaayka scroll reveal unavailable:', error);
        root.classList.remove('gsap-reveal');
      }
    };

    if ('requestIdleCallback' in window) {
      idleHandle = window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      timerHandle = window.setTimeout(run, 800);
    }

    return () => {
      cancelled = true;
      if (idleHandle !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timerHandle !== null) window.clearTimeout(timerHandle);
      ctx?.revert?.();
      ctx = null;
      root.classList.remove('gsap-reveal');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
