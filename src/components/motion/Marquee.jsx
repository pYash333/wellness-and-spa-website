import { Fragment } from 'react';
import { cn } from '../../utils/cn.js';

/**
 * Endless horizontal ticker band. The list is rendered twice so the loop is
 * seamless, and the duplicate is hidden from assistive technology, a single
 * readable sentence is provided instead.
 *
 * Hovering pauses the scroll so the items stay readable.
 *
 * @param {string[]} items
 * @param {React.ReactNode} [separator] node placed between items
 * @param {boolean} [reverse=false] travel right instead of left
 * @param {string} [srLabel] sentence announced to screen readers
 */
export default function Marquee({
  items,
  separator,
  reverse = false,
  className,
  itemClassName,
  srLabel,
}) {
  return (
    <div className={cn('marquee-paused overflow-hidden', className)}>
      <p className="sr-only">{srLabel ?? items.join(', ')}</p>
      <div
        aria-hidden="true"
        className={cn(
          'flex w-max items-center',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
      >
        {[0, 1].map((pass) => (
          <Fragment key={pass}>
            {items.map((item, index) => (
              <span key={`${pass}-${item}-${index}`} className="flex items-center">
                <span className={cn('px-7 whitespace-nowrap', itemClassName)}>{item}</span>
                {separator}
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
