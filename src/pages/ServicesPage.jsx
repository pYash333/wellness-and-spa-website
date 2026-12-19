import { CalendarCheck, Check, Clock3, Flower2, HeartHandshake, Leaf, MessageCircle, Sparkles } from 'lucide-react';
import { IMAGES } from '../constants/images.js';
import { FEATURED_SERVICE, SERVICES } from '../constants/services.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import Button from '../components/ui/Button.jsx';
import Container from '../components/common/Container.jsx';
import CTASection from '../components/common/CTASection.jsx';
import PageHero from '../components/common/PageHero.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ServiceCard from '../components/cards/ServiceCard.jsx';

const SERVICE_BENEFITS = [
  { icon: Leaf, title: 'Plant-based, always', text: 'Botanical oils and gentle formulas, never harsh, never upsold.' },
  { icon: Clock3, title: 'Your full appointment', text: 'Treatments run to their full length, with rest time built in after.' },
  { icon: HeartHandshake, title: 'Tailored on the day', text: 'Pressure, oils and focus areas are chosen with you, not for you.' },
  { icon: Sparkles, title: 'Calm, private rooms', text: 'Every treatment is one-to-one in a quiet, light-filled suite.' },
];

const BOOKING_STEPS = [
  {
    icon: MessageCircle,
    title: 'Tell us what you need',
    text: 'Message or call with how you are feeling and when suits you. Unsure which treatment? That is exactly what the conversation is for.',
  },
  {
    icon: CalendarCheck,
    title: 'We tailor your visit',
    text: 'We confirm your therapist, treatment length and any preferences, oils, pressure, focus areas, before you arrive.',
  },
  {
    icon: Flower2,
    title: 'Arrive, exhale, restore',
    text: 'Herbal tea on arrival, a treatment shaped around you, and time afterwards to simply rest. Leave when you are ready.',
  },
];

export default function ServicesPage() {
  usePageMeta(
    'Services & Treatments | Verda Spa & Wellness Sanctuary',
    'Explore Verda treatments: Swedish and deep tissue massage, hot stone therapy, aromatherapy rituals, botanical facials and our signature rest ritual.',
  );

  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Rituals for body, mind & skin"
        description="Six considered treatments, each personalised on the day and never rushed. Find the one your body has been asking for."
        image={IMAGES.heroRoyal}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      {/* ---------- Intro ---------- */}
      <section className="bg-ivory-50 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our treatments"
              title="Skilled hands, warm botanicals, real rest"
              description="Every treatment begins with a short conversation about how you feel today. Choose a starting point below, your therapist will shape the rest around you."
            />
          </Reveal>
        </Container>
      </section>

      {/* ---------- Featured treatment ---------- */}
      <section aria-labelledby="featured-heading" className="bg-ivory-50 pb-20 sm:pb-28">
        <Container>
          <Reveal>
            <article className="grid overflow-hidden rounded-panel bg-white shadow-soft ring-1 ring-sand-200 lg:grid-cols-2">
              <div className="relative min-h-[20rem]">
                <img
                  src={IMAGES.heroMain}
                  alt={FEATURED_SERVICE.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute top-6 left-6 rounded-full bg-champagne-400 px-4 py-1.5 text-xs font-extrabold tracking-[0.16em] text-forest-950 uppercase shadow-lift">
                  Featured ritual
                </span>
              </div>
              <div className="p-9 sm:p-12 lg:p-14">
                <p className="text-xs font-bold tracking-[0.28em] text-champagne-700 uppercase">{FEATURED_SERVICE.tagline}</p>
                <h2 id="featured-heading" className="mt-3 font-display text-4xl font-semibold tracking-[-0.025em] text-forest-950 sm:text-5xl">
                  {FEATURED_SERVICE.name}
                </h2>
                <p className="mt-5 leading-relaxed sm:text-lg">{FEATURED_SERVICE.details}</p>
                <ul className="mt-7 space-y-3">
                  {FEATURED_SERVICE.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 font-semibold text-forest-800">
                      <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-champagne-700" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-sand-200 pt-8">
                  <p className="flex items-center gap-2 font-bold text-forest-800">
                    <Clock3 aria-hidden="true" className="h-5 w-5 text-champagne-700" /> {FEATURED_SERVICE.duration}
                  </p>
                  <Button to="/contact" variant="champagne" className="ml-auto" icon>Book this ritual</Button>
                </div>
              </div>
            </article>
          </Reveal>
        </Container>
      </section>

      {/* ---------- All services ---------- */}
      <section className="texture-dots bg-sage-50 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="The treatment menu"
              title="Six ways back to yourself"
              description="Read more on any treatment to see what is included, then book, or talk it through with us first. There are no wrong answers."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={(index % 3) * 110} className="h-full">
                <ServiceCard service={service} detailed />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- Benefits strip ---------- */}
      <section className="bg-ivory-100 py-16 sm:py-20">
        <Container>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_BENEFITS.map((benefit, index) => (
              <Reveal key={benefit.title} as="li" delay={index * 90} className="flex flex-col items-center text-center">
                <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-forest-700 ring-1 ring-sand-300">
                  <benefit.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.025em] text-forest-950">{benefit.title}</h3>
                <p className="mt-2 max-w-[16rem] text-sm leading-relaxed">{benefit.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- How booking works ---------- */}
      <section className="bg-ivory-50 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Booking, gently"
              title="Three small steps to stillness"
            />
          </Reveal>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {BOOKING_STEPS.map((step, index) => (
              <Reveal
                key={step.title}
                as="li"
                delay={index * 110}
                className="relative h-full rounded-[1.8rem] bg-white p-8 ring-1 ring-sand-200 transition-shadow hover:shadow-soft sm:p-10"
              >
                <span aria-hidden="true" className="absolute top-7 right-8 font-serif text-5xl text-sage-200 italic">
                  {index + 1}
                </span>
                <step.icon aria-hidden="true" className="h-8 w-8 text-forest-700" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.025em] text-forest-950">{step.title}</h3>
                <p className="mt-3 leading-relaxed">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Why choose our services ---------- */}
      <section className="bg-forest-950 py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              tone="light"
              eyebrow="Why Verda treatments"
              title="Not a menu. A conversation."
              description="Treatment lists can feel like homework. Ours is a starting point, the real plan is made with you, in the room, on the day."
            />
            <ul className="mt-9 space-y-4">
              {[
                'A consultation before every treatment, however familiar you are',
                'The same therapist each visit, where you would like that',
                'Botanical oils blended and warmed to your preference',
                'Time built in afterwards to rest, never treated as an upsell',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3.5 font-semibold text-sage-100">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne-400/20 text-champagne-300">
                    <Check className="h-4 w-4" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Button to="/contact" variant="champagne" size="lg" className="mt-10" icon>Talk to us first</Button>
          </Reveal>
          <Reveal delay={140}>
            <div className="relative">
              <div aria-hidden="true" className="absolute -top-4 -right-4 h-full w-full rounded-t-[10rem] rounded-b-[2rem] border border-champagne-400/40" />
              <img
                src={IMAGES.featureTwo}
                alt="A guest enjoying a calm, one-to-one treatment at Verda"
                loading="lazy"
                className="relative aspect-[4/5] w-full rounded-t-[10rem] rounded-b-[2rem] object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection
        image={IMAGES.heroElite}
        imageAlt=""
        title="Not sure where to begin? Start with a hello."
        description="Tell us how you have been feeling and we will suggest a gentle starting point, no obligation, no sales pitch."
      />
    </>
  );
}
