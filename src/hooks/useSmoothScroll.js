import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../lib/motion.js';

/**
 * Momentum ("smooth") scrolling for the whole document, driven by Lenis and
 * kept in lockstep with GSAP's ticker so ScrollTrigger stays frame-accurate.
 *
 * Skipped entirely when the visitor prefers reduced motion, the page then
 * scrolls natively.
 *
 * @returns {void}
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    // Drive Lenis from GSAP's ticker instead of its own rAF loop.
    const update = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    lenis.on('scroll', ScrollTrigger.update);

    // Expose it so anchor links and the "back to top" control can use it.
    window.__lenis = lenis;

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
}

/**
 * Scrolls to the top of the page, through Lenis when it is running so the
 * motion matches the rest of the site.
 *
 * @param {boolean} [immediate=false] jump instead of animating
 */
export function scrollToTop(immediate = false) {
  const lenis = typeof window !== 'undefined' ? window.__lenis : null;
  if (lenis) {
    lenis.scrollTo(0, { immediate });
    return;
  }
  window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}

export default useSmoothScroll;
