import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn.js';
import Container from './Container.jsx';
import SplitHeading from './SplitHeading.jsx';

/**
 * Inner-page hero with photographic backdrop and breadcrumb trail.
 * Each page passes its own image so every route has its own character.
 *
 * Top padding clears the floating header, which overlays the page.
 *
 * @param {string} eyebrow
 * @param {string} title
 * @param {string} [description]
 * @param {string} image
 * @param {string} [imageAlt='']
 * @param {{label: string, to?: string}[]} crumbs last crumb is the current page
 */
export default function PageHero({ eyebrow, title, description, image, imageAlt = '', crumbs = [] }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/92 via-forest-950/65 to-forest-900/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-forest-950/85 to-transparent"
      />

      <Container className="pt-36 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28">
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-bold tracking-[0.12em]">
            {crumbs.map((crumb, index) => {
              const isLast = index === crumbs.length - 1;
              return (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  {index > 0 ? <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-sage-300/70" /> : null}
                  {isLast || !crumb.to ? (
                    <span aria-current={isLast ? 'page' : undefined} className="inline-flex min-h-11 items-center text-champagne-300">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link to={crumb.to} className="link-wipe -mx-2 inline-flex min-h-11 items-center px-2 text-ivory-100/80 transition-colors hover:text-ivory-50">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="animate-rise mt-9" style={{ animationDelay: '90ms' }}>
          <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.7rem] font-bold tracking-[0.2em] text-ivory-50 uppercase">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-champagne-300" />
            {eyebrow}
          </span>
        </p>

        <SplitHeading
          as="h1"
          type="words"
          immediate
          delay={220}
          className={cn(
            'mt-6 max-w-3xl font-display text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-ivory-50 sm:text-6xl lg:text-7xl',
          )}
        >
          {title}
        </SplitHeading>

        {description ? (
          <p
            className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-ivory-100/85 sm:text-lg"
            style={{ animationDelay: '480ms' }}
          >
            {description}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
