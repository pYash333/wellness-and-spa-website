import { useState } from 'react';
import { Check, ChevronDown, Clock } from 'lucide-react';
import { cn } from '../../utils/cn.js';
import Button from '../ui/Button.jsx';

/**
 * Treatment card. Two treatments:
 * - default (homepage): arch-topped image, icon medallion, ghost numeral
 *   and a link through to Services
 * - `detailed` (Services page): expands in place to reveal the full
 *   description and benefits, the "Read more" control is a real button.
 *
 * @param {object} service entry from constants/services.js
 * @param {boolean} [detailed=false]
 * @param {number} [index] position, shown as the ghost numeral
 */
export default function ServiceCard({ service, detailed = false, index }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = service.icon;
  const panelId = `service-details-${service.id}`;

  return (
    <article
      id={service.id}
      className="hover-lift group relative flex h-full scroll-mt-32 flex-col overflow-hidden rounded-card bg-white ring-1 ring-sand-200"
    >
      <div className="relative overflow-hidden">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="h-56 w-full origin-[50%_20%] object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-forest-950/55 px-3 py-1.5 text-[0.7rem] font-bold tracking-[0.12em] text-ivory-50 uppercase backdrop-blur">
          <Clock aria-hidden="true" className="h-3.5 w-3.5" /> {service.duration}
        </span>
      </div>

      {/* Icon medallion straddles the image / content seam */}
      <div className="relative z-10 -mt-7 px-7">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-100 text-forest-700 ring-4 ring-white transition-colors duration-500 group-hover:bg-forest-600 group-hover:text-ivory-50"
        >
          <Icon className="h-6 w-6" strokeWidth={1.6} />
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-7 pt-5">
        {typeof index === 'number' ? (
          <span
            aria-hidden="true"
            className="absolute top-4 right-7 font-serif text-4xl text-sage-200 italic transition-colors duration-500 group-hover:text-champagne-200"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        ) : null}

        <p className="text-[0.7rem] font-bold tracking-[0.2em] text-champagne-700 uppercase">{service.tagline}</p>
        <h3 className="mt-2 pr-12 font-display text-[1.35rem] leading-snug font-semibold tracking-[-0.02em] text-forest-950">
          {service.name}
        </h3>
        <p className="mt-3 leading-relaxed">{service.description}</p>

        {detailed ? (
          <>
            <div id={panelId} hidden={!expanded} className="mt-5 border-t border-sand-200 pt-5">
              <p className="leading-relaxed">{service.details}</p>
              <ul className="mt-4 space-y-2">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm">
                    <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-forest-500" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                aria-expanded={expanded}
                aria-controls={panelId}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-bold text-forest-700 transition-colors hover:text-champagne-700"
              >
                {expanded ? 'Show less' : 'Read more'}
                <ChevronDown
                  aria-hidden="true"
                  className={cn('h-4 w-4 transition-transform duration-300', expanded && 'rotate-180')}
                />
              </button>
              <Button to="/contact" size="sm" variant="outline" icon className="ml-auto">
                Book
              </Button>
            </div>
          </>
        ) : (
          <div className="mt-auto pt-6">
            <Button
              to="/services"
              size="sm"
              variant="ghost"
              icon
              className="-ml-1.5 pr-4 text-forest-700"
            >
              Discover this ritual
            </Button>
          </div>
        )}
      </div>

      {/* Hairline that draws itself across the foot of the card on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-forest-600 to-champagne-400 transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
    </article>
  );
}
