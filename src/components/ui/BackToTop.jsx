import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '../../hooks/useSmoothScroll.js';
import { cn } from '../../utils/cn.js';

/**
 * Floating control that returns the visitor to the top of the page. Appears
 * once they are well past the first screen, and rides the same momentum
 * scrolling as the rest of the site.
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => scrollToTop()}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        'fixed right-5 bottom-5 z-[100] flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-forest-800 text-ivory-50 shadow-float transition-all duration-500 hover:bg-forest-600 sm:right-8 sm:bottom-8',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <ArrowUp aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}
