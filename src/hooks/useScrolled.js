import { useEffect, useState } from 'react';

/**
 * Returns true once the page has scrolled past `offset` pixels.
 * Used by the navbar for its refined scrolled state.
 */
export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);
  return scrolled;
}

export default useScrolled;
