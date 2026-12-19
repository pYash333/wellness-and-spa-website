import { Phone } from 'lucide-react';
import { CONTACT } from '../../constants/site.js';
import Button from '../ui/Button.jsx';
import Magnetic from '../motion/Magnetic.jsx';
import Container from './Container.jsx';
import Reveal from './Reveal.jsx';
import SplitHeading from './SplitHeading.jsx';

/**
 * Shared appointment call-to-action band with photographic backdrop.
 *
 * @param {string} title
 * @param {string} [description]
 * @param {string} image
 * @param {string} [imageAlt='']
 */
export default function CTASection({
  title = 'Begin your ritual of rest',
  description = 'Reserve a treatment, ask a question, or simply let us help you choose. We reply personally to every message.',
  image,
  imageAlt = '',
}) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="texture-grain relative isolate overflow-hidden bg-forest-950"
    >
      <img src={image} alt={imageAlt} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/78" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/60 via-transparent to-forest-950/80"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-champagne-400/10 blur-3xl"
      />

      <Container className="py-20 text-center sm:py-28">
        <Reveal>
          <p className="flex justify-center">
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.2em] text-ivory-50 uppercase">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-champagne-300" />
              Book a visit
            </span>
          </p>
        </Reveal>

        <SplitHeading
          id="cta-heading"
          className="mx-auto mt-6 max-w-2xl font-display text-[2.1rem] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-ivory-50 sm:text-5xl"
        >
          {title}
        </SplitHeading>

        <Reveal delay={140}>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-sage-100/90 sm:text-lg">{description}</p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Magnetic strength={0.25}>
              <Button to="/contact" variant="champagne" size="lg" icon>
                Book an appointment
              </Button>
            </Magnetic>
            <Button href={CONTACT.phoneHref} variant="outlineLight" size="lg">
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0" /> {CONTACT.phoneDisplay}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
