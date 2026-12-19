import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../lib/motion.js';
import Logo from '../ui/Logo.jsx';

/**
 * Brief opening curtain shown while webfonts settle, then wiped away upward.
 *
 * It only ever covers content that is already rendered beneath it, and it
 * always dismisses, on fonts-ready, or after a 1.6s safety timeout if that
 * promise never settles. Skipped for reduced motion and on repeat navigations
 * within the session.
 */
export default function Preloader() {
  const [mounted, setMounted] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    return !window.sessionStorage?.getItem('verda-intro-played');
  });
  const ref = useRef(null);

  useEffect(() => {
    if (!mounted) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    let done = false;
    const dismiss = () => {
      if (done) return;
      done = true;
      window.sessionStorage?.setItem('verda-intro-played', '1');
      gsap.to(node, {
        yPercent: -100,
        duration: 0.9,
        ease: 'expo.inOut',
        onComplete: () => setMounted(false),
      });
    };

    const safety = window.setTimeout(dismiss, 1600);
    const ready = document.fonts?.ready ?? Promise.resolve();
    ready.then(() => window.setTimeout(dismiss, 350));

    return () => {
      window.clearTimeout(safety);
      gsap.killTweensOf(node);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-forest-950"
    >
      <div className="animate-fade-in flex flex-col items-center gap-5">
        <Logo tone="light" className="h-14 w-14" />
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="animate-pulse-ring h-1.5 w-1.5 rounded-full bg-champagne-400"
              style={{ animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
