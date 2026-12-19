import { cn } from '../../utils/cn.js';

/**
 * Original Verda logomark: sanctuary arches with a young sprout , 
 * shelter, growth and calm in one quiet glyph. Drawn from scratch for this brand.
 *
 * @param {'dark'|'light'} [tone='dark'] dark mark for light backgrounds, light for dark ones
 * @param {string} [className] sizing classes for the mark (default h-11 w-11)
 */
export default function Logo({ tone = 'dark', className = 'h-11 w-11' }) {
  const light = tone === 'light';
  return (
    <span className="inline-flex items-center gap-3">
      <svg viewBox="0 0 48 48" className={cn('shrink-0', className)} aria-hidden="true" focusable="false">
        <path
          d="M9 43V21c0-9 7-16 15-16s15 7 15 16v22"
          fill="none"
          stroke={light ? '#F8F6EA' : '#383C2E'}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M16.5 43V23.5c0-5.5 3.4-10 7.5-10s7.5 4.5 7.5 10V43"
          fill="none"
          stroke={light ? '#C3CCAE' : '#A5B18B'}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path d="M24 43V31" stroke={light ? '#F8F6EA' : '#474C3A'} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 34.5c-5 0-8.3-2.8-8.8-7.7 4.9.3 8 3 8.8 7.7Z" fill="#CBAB6B" />
        <path d="M24 30c5 0 8.3-2.8 8.8-7.7-4.9.3-8 3-8.8 7.7Z" fill={light ? '#DCC48C' : '#8A9770'} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.35rem] font-semibold tracking-[0.34em]',
            light ? 'text-ivory-50' : 'text-forest-900',
          )}
        >
          VERDA
        </span>
        <span
          className={cn(
            'mt-1.5 text-[0.7rem] font-bold tracking-[0.26em] uppercase',
            light ? 'text-sage-300' : 'text-champagne-700',
          )}
        >
          Spa &amp; Wellness
        </span>
      </span>
    </span>
  );
}
