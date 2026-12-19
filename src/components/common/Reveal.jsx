import { useLayoutEffect, useRef } from 'react';
import { EASE, TRIGGER_START, gsap, prefersReducedMotion } from '../../lib/motion.js';
import { cn } from '../../utils/cn.js';

const FROM = {
  up: { y: 44, opacity: 0 },
  down: { y: -44, opacity: 0 },
  left: { x: -52, opacity: 0 },
  right: { x: 52, opacity: 0 },
  fade: { opacity: 0 },
  zoom: { scale: 0.94, opacity: 0 },
  blur: { opacity: 0, y: 26, filter: 'blur(10px)' },
};

/**
 * Reveals content once, the first time it scrolls into view.
 *
 * With `stagger` set, the element's direct children animate in sequence
 * instead of the wrapper moving as one block.
 *
 * Visitors who prefer reduced motion see the finished state immediately.
 *
 * @param {'up'|'down'|'left'|'right'|'fade'|'zoom'|'blur'} [direction='up']
 * @param {number} [delay=0] delay in ms
 * @param {number} [stagger=0] seconds between children
 * @param {React.ElementType} [as='div'] element to render
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  stagger = 0,
  duration = 1,
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const targets = stagger ? Array.from(node.children) : node;
      if (stagger && targets.length === 0) return;

      gsap.from(targets, {
        ...(FROM[direction] ?? FROM.up),
        duration,
        delay: delay / 1000,
        ease: EASE,
        stagger,
        clearProps: 'filter',
        scrollTrigger: { trigger: node, start: TRIGGER_START, once: true },
      });
    }, node);

    return () => ctx.revert();
  }, [delay, direction, stagger, duration]);

  return (
    <Tag ref={ref} className={cn('min-w-0', className)} {...rest}>
      {children}
    </Tag>
  );
}
