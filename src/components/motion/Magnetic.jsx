import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import { cn } from '../../utils/cn.js';

/**
 * Pulls its child gently toward the pointer while the pointer is over it,
 * then springs back on leave. Used on primary buttons and icon controls to
 * make them feel physical.
 *
 * Pointer-driven only, so keyboard and touch users are unaffected; skipped
 * entirely under reduced motion.
 *
 * @param {number} [strength=0.3] 0 = inert, 1 = follows the pointer exactly
 */
export default function Magnetic({ children, className, strength = 0.3, ...rest }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const moveX = gsap.quickTo(node, 'x', { duration: 0.5, ease: 'power3.out' });
    const moveY = gsap.quickTo(node, 'y', { duration: 0.5, ease: 'power3.out' });

    const onMove = (event) => {
      const rect = node.getBoundingClientRect();
      moveX((event.clientX - (rect.left + rect.width / 2)) * strength);
      moveY((event.clientY - (rect.top + rect.height / 2)) * strength);
    };
    const onLeave = () => {
      gsap.to(node, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    };

    node.addEventListener('pointermove', onMove);
    node.addEventListener('pointerleave', onLeave);
    return () => {
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
      gsap.killTweensOf(node);
    };
  }, [strength]);

  return (
    <div ref={ref} className={cn('inline-block will-change-transform', className)} {...rest}>
      {children}
    </div>
  );
}
