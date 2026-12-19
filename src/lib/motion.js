import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

/** Shared easing so every motion on the site feels like one hand. */
export const EASE = 'power3.out';
export const EASE_EXPO = 'expo.out';

/**
 * True when the visitor has asked the system for reduced motion.
 * Every animated component checks this and renders the resting state instead.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Default ScrollTrigger start position, fires a little before the element lands. */
export const TRIGGER_START = 'top 85%';

export { gsap, ScrollTrigger, SplitText };
