import { useLayoutEffect, useRef } from 'react';
import { SplitText, TRIGGER_START, gsap, prefersReducedMotion } from '../../lib/motion.js';

/**
 * Display heading whose lines (or words) rise out from behind a mask as the
 * heading scrolls into view, the signature editorial reveal of the design.
 *
 * Splitting waits for webfonts to load so line breaks are measured against the
 * real typeface, and re-splits on resize. Visitors who prefer reduced motion
 * get the plain heading with no splitting at all.
 *
 * @param {React.ElementType} [as='h2'] heading level to render
 * @param {'lines'|'words'} [type='lines'] what to animate
 * @param {number} [delay=0] delay in ms
 * @param {boolean} [immediate=false] play on mount instead of on scroll (hero use)
 */
export default function SplitHeading({
  as: Tag = 'h2',
  type = 'lines',
  delay = 0,
  immediate = false,
  stagger,
  className,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    let split = null;
    let cancelled = false;
    const step = stagger ?? (type === 'words' ? 0.055 : 0.12);

    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    fontsReady.then(() => {
      if (cancelled || !ref.current) return;

      split = SplitText.create(el, {
        type,
        mask: type,
        autoSplit: true,
        onSplit(self) {
          const targets = type === 'words' ? self.words : self.lines;

          // An overflow:hidden mask clips to its padding box, so tight display
          // line-heights would shear the descenders off g, y, Q and commas.
          // Pad each mask downward and pull the same amount back out of flow.
          targets.forEach((target) => {
            const mask = target.parentElement;
            if (!mask) return;
            mask.style.paddingBottom = '0.16em';
            mask.style.marginBottom = '-0.16em';
          });

          return gsap.from(targets, {
            yPercent: 115,
            opacity: 0,
            duration: 1.05,
            delay: delay / 1000,
            ease: 'expo.out',
            stagger: step,
            ...(immediate
              ? {}
              : { scrollTrigger: { trigger: el, start: TRIGGER_START, once: true } }),
          });
        },
      });
    });

    return () => {
      cancelled = true;
      split?.revert();
    };
  }, [delay, type, immediate, stagger]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
