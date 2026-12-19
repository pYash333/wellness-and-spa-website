import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import { cn } from '../../utils/cn.js';

/**
 * Drifts its content vertically as the section scrolls past, so stacked
 * images separate in depth instead of moving as one flat plane.
 *
 * Disabled below `minWidth` (parallax reads as jitter on small screens) and
 * for visitors who prefer reduced motion.
 *
 * @param {number} [speed=0.14] share of the scroll distance to drift; negative inverts
 * @param {number} [minWidth=768] viewport width in px below which it stays still
 */
export default function Parallax({ children, className, speed = 0.14, minWidth = 768, ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia();
    mm.add(`(min-width: ${minWidth}px)`, () => {
      gsap.fromTo(
        node,
        { yPercent: speed * 60 },
        {
          yPercent: -speed * 60,
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, [speed, minWidth]);

  return (
    <div ref={ref} className={cn('will-change-transform', className)} {...rest}>
      {children}
    </div>
  );
}
