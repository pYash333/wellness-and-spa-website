import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';

const HOVER_SELECTOR = 'a, button, [role="button"], input, textarea, select, [data-cursor]';

/**
 * A soft ring that trails the pointer and swells over anything interactive.
 *
 * The system cursor is deliberately left visible underneath, the ring is an
 * accent on top of it, not a replacement, so pointer precision and every OS
 * cursor affordance (text beam, resize, disabled) still work.
 *
 * Rendered only for fine pointers; CSS hides it on touch and coarse devices,
 * and it never mounts when reduced motion is requested.
 */
export default function Cursor() {
  const ringRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;

    const ring = ringRef.current;
    if (!ring) return undefined;

    gsap.set(ring, { opacity: 0 });

    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' });

    let shown = false;
    const onMove = (event) => {
      if (!shown) {
        shown = true;
        gsap.to(ring, { opacity: 1, duration: 0.3 });
      }
      moveRingX(event.clientX);
      moveRingY(event.clientY);
    };

    const onOver = (event) => {
      const interactive = event.target instanceof Element && event.target.closest(HOVER_SELECTOR);
      ring.dataset.hover = interactive ? 'true' : 'false';
    };

    const onLeave = () => gsap.to(ring, { opacity: 0, duration: 0.25 });
    const onEnter = () => gsap.to(ring, { opacity: 1, duration: 0.25 });

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
      gsap.killTweensOf(ring);
    };
  }, []);

  return <div ref={ringRef} aria-hidden="true" className="cursor-ring" />;
}
