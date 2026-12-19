import { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../../utils/cn.js';

/**
 * Accessible FAQ accordion, one answer open at a time, animated height.
 * Each question sits on its own card so the open panel reads as a raised
 * surface rather than a divider list.
 *
 * @param {{question: string, answer: string}[]} items
 */
export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `faq-button-${index}`;
        const panelId = `faq-panel-${index}`;
        return (
          <div
            key={item.question}
            className={cn(
              'overflow-hidden rounded-card transition-all duration-500',
              open ? 'bg-white shadow-soft ring-1 ring-sand-200' : 'bg-sage-50 ring-1 ring-sand-200 hover:bg-white',
            )}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
              >
                <span className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="font-serif text-base text-champagne-700 italic">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={cn(
                      'font-display text-lg leading-snug font-semibold tracking-[-0.02em] transition-colors sm:text-xl',
                      open ? 'text-forest-700' : 'text-forest-950',
                    )}
                  >
                    {item.question}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 transition-all duration-400',
                    open
                      ? 'rotate-45 bg-forest-600 text-ivory-50 ring-forest-600'
                      : 'bg-white text-forest-700 ring-sand-300',
                  )}
                >
                  <Plus className="h-5 w-5" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                'grid transition-all duration-500 ease-out',
                open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-3xl px-6 pb-6 pl-14 leading-relaxed sm:px-7 sm:pl-16">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
