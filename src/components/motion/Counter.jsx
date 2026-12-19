import { useLayoutEffect, useRef } from 'react';
import { TRIGGER_START, gsap, prefersReducedMotion } from '../../lib/motion.js';

/**
 * Statistic that counts up from zero the first time it scrolls into view.
 *
 * The final value is rendered into the DOM up front, so screen readers and
 * visitors with motion turned off always read the real number.
 *
 * @param {number} value the number to count to
 * @param {string} [suffix=''] trailing text, e.g. '+' or 'k+'
 * @param {string} [prefix='']
 * @param {number} [duration=2] seconds
 */
export default function Counter({ value, suffix = '', prefix = '', duration = 2, className }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration,
        ease: 'power2.out',
        onUpdate() {
          node.textContent = `${prefix}${Math.round(counter.n).toLocaleString()}${suffix}`;
        },
        scrollTrigger: { trigger: node, start: TRIGGER_START, once: true },
      });
    }, node);

    return () => ctx.revert();
  }, [value, suffix, prefix, duration]);

  return (
    <span ref={ref} className={className}>
      {`${prefix}${value.toLocaleString()}${suffix}`}
    </span>
  );
}
