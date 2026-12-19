import { cn } from '../../utils/cn.js';
import SplitHeading from './SplitHeading.jsx';

/**
 * Editorial section heading: a pill eyebrow, a display title whose lines rise
 * into view, and optional intro copy.
 *
 * @param {string} [eyebrow] small label above the title
 * @param {React.ReactNode} title
 * @param {string} [description]
 * @param {'left'|'center'} [align='center']
 * @param {'dark'|'light'} [tone='dark'] dark = for light backgrounds
 * @param {React.ElementType} [as='h2'] heading level
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
  as = 'h2',
  className,
  titleClassName,
  headingId,
}) {
  const centered = align === 'center';
  const light = tone === 'light';

  return (
    <div className={cn('max-w-2xl', centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p className={cn('flex', centered && 'justify-center')}>
          <span
            className={cn(
              'inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.2em] uppercase',
              light
                ? 'bg-white/10 text-champagne-200 ring-1 ring-white/20 backdrop-blur'
                : 'bg-sage-100 text-forest-700 ring-1 ring-sage-200',
            )}
          >
            <span
              aria-hidden="true"
              className={cn('h-1.5 w-1.5 rounded-full', light ? 'bg-champagne-300' : 'bg-champagne-500')}
            />
            {eyebrow}
          </span>
        </p>
      ) : null}

      <SplitHeading
        as={as}
        id={headingId}
        className={cn(
          'mt-5 font-display text-[2.1rem] leading-[1.1] font-semibold tracking-[-0.025em] text-balance sm:text-[2.75rem] lg:text-5xl',
          light ? 'text-ivory-50' : 'text-forest-950',
          titleClassName,
        )}
      >
        {title}
      </SplitHeading>

      {description ? (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed text-pretty sm:text-lg',
            light ? 'text-sage-100/90' : 'text-body',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
