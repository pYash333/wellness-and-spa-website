import { useLayoutEffect, useRef } from 'react';
import { ScrollTrigger, gsap, prefersReducedMotion } from '../../lib/motion.js';

/**
 * Hairline reading-progress rail pinned to the very top of the viewport,
 * filling from left to right as the page is scrolled.
 */
export default function ScrollProgress() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        node,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[3px]">
      <div
        ref={ref}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-forest-600 via-champagne-400 to-forest-500"
      />
    </div>
  );
}
