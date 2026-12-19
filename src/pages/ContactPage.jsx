import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { IMAGES } from '../constants/images.js';
import { FAQS } from '../constants/content.js';
import { CONTACT, OPENING_HOURS } from '../constants/site.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import Container from '../components/common/Container.jsx';
import CTASection from '../components/common/CTASection.jsx';
import FaqAccordion from '../components/common/FaqAccordion.jsx';
import PageHero from '../components/common/PageHero.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import Button from '../components/ui/Button.jsx';

const INFO_CARDS = [
  {
    icon: MapPin,
    title: 'Visit us',
    lines: [CONTACT.addressLines[0], CONTACT.addressLines[1], '(Demo address)'],
  },
  {
    icon: Phone,
    title: 'Call us',
    lines: [CONTACT.phoneDisplay, 'We happily answer during opening hours'],
    href: CONTACT.phoneHref,
    hrefLabel: 'Call Verda',
  },
  {
    icon: Mail,
    title: 'Write to us',
    lines: [CONTACT.email, 'We reply personally, in opening hours'],
    href: CONTACT.emailHref,
    hrefLabel: 'Email Verda',
  },
  {
    icon: Clock,
    title: 'Opening hours',
    lines: OPENING_HOURS.map((row) => `${row.days}: ${row.hours}`),
  },
];

/** Stylised, dependency-free map illustration with a pin and directions link. */
function MapIllustration() {
  return (
    <div className="relative w-full max-w-full min-w-0 overflow-hidden rounded-panel bg-sage-100 ring-1 ring-sage-200" role="img" aria-label={`Stylised map showing Verda at ${CONTACT.addressLines.join(', ')}`}>
      <svg aria-hidden="true" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" className="block h-[26rem] w-full max-w-full">
        <rect width="800" height="420" fill="#EFF2E7" />
        <ellipse cx="650" cy="90" rx="190" ry="110" fill="#DDE3CE" />
        <ellipse cx="120" cy="340" rx="170" ry="100" fill="#DDE3CE" />
        <g stroke="#FFFEF6" strokeWidth="22" strokeLinecap="round">
          <path d="M-20 260 C 180 220, 320 300, 520 250 S 760 190, 830 210" fill="none" />
          <path d="M180 -20 C 220 140, 160 300, 230 440" fill="none" />
          <path d="M470 -20 C 440 130, 520 280, 490 440" fill="none" />
          <path d="M-20 110 C 240 90, 480 140, 830 80" fill="none" />
        </g>
        <g stroke="#E3DDC9" strokeWidth="4" strokeDasharray="10 10">
          <path d="M330 420 C 360 300, 330 200, 400 90" fill="none" />
          <path d="M520 250 C 590 230, 660 250, 820 200" fill="none" />
        </g>
        <rect x="392" y="150" width="18" height="34" rx="3" fill="#DCC48C" opacity="0.8" transform="rotate(8 400 160)" />
        <rect x="452" y="196" width="26" height="18" rx="3" fill="#DCC48C" opacity="0.7" />
        <rect x="268" y="176" width="22" height="16" rx="3" fill="#DCC48C" opacity="0.7" />
      </svg>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[80%]">
        <span aria-hidden="true" className="relative flex h-14 w-14 items-center justify-center rounded-full bg-champagne-400 text-forest-950 shadow-lift">
          <span className="absolute inset-0 animate-ping rounded-full bg-champagne-400/35" />
          <MapPin className="relative h-7 w-7" />
        </span>
      </div>
      <div className="absolute bottom-5 left-5 max-w-xs rounded-2xl bg-white/95 p-5 shadow-lift backdrop-blur">
        <p className="font-display text-xl font-semibold tracking-[-0.025em] text-forest-950">Verda Spa &amp; Wellness</p>
        <p className="mt-1 text-sm">
          {CONTACT.addressLines.join(', ')} <span className="text-body/70">(demo address)</span>
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=spa+wellness+sanctuary"
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold tracking-wide text-forest-700 uppercase transition-colors hover:text-champagne-700"
        >
          Get directions <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export default function ContactPage() {
  usePageMeta(
    'Contact Us | Verda Spa & Wellness Sanctuary',
    'Contact Verda to book a treatment or ask a question: visit us at our demo Garden District address, call +1 (555) 010-2030, or send a message.',
  );

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We would love to hear from you"
        description="Book a treatment, ask which ritual would suit you, or simply say hello. Every message is answered personally during opening hours."
        image={IMAGES.appointment}
        imageAlt="A guest relaxing during a hot stone treatment beside the spa pool"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      {/* ---------- Contact information ---------- */}
      <section aria-label="Contact information" className="bg-ivory-50 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Get in touch"
              title="Four easy ways to reach us"
              description="However you prefer to talk, in person, by phone or in writing, you will reach a human, not a booking bot."
            />
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {INFO_CARDS.map((card, index) => (
              <Reveal
                key={card.title}
                as="li"
                delay={index * 90}
                className="flex h-full flex-col rounded-card bg-white p-7 ring-1 ring-sand-200 transition-shadow hover:shadow-soft"
              >
                  <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-100 text-forest-700 ring-1 ring-sage-200">
                    <card.icon className="h-5.5 w-5.5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-forest-950">{card.title}</h3>
                  <address className="mt-2.5 space-y-1 leading-relaxed not-italic">
                    {card.lines.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </address>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 text-sm font-bold tracking-[0.12em] text-forest-700 uppercase transition-colors hover:text-champagne-700"
                    >
                      {card.hrefLabel} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  ) : null}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Form + hours ---------- */}
      <section aria-labelledby="message-heading" className="texture-dots bg-ivory-100 py-20 sm:py-28">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-panel bg-white p-7 ring-1 ring-sand-200 shadow-soft sm:p-10 lg:p-12">
              <p className="text-xs font-bold tracking-[0.28em] text-champagne-700 uppercase">Send a message</p>
              <h2 id="message-heading" className="mt-3 font-display text-4xl font-semibold tracking-[-0.025em] text-balance text-forest-950">
                Tell us how you have been feeling
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed">
                A treatment in mind, a date in mind, or just a question, all are welcome. Phone and subject are optional, everything else helps us reply well.
              </p>
              <div className="mt-9">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-5">
            <aside aria-label="Opening hours and quick contact" className="flex h-full min-w-0 flex-col rounded-panel bg-forest-950 p-6 text-ivory-50 shadow-soft sm:p-10">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-ivory-50">Opening hours</h2>
              <dl className="mt-7 divide-y divide-white/12">
                {OPENING_HOURS.map((row) => (
                  <div key={row.days} className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="font-bold text-sage-100">{row.days}</dt>
                    <dd className="text-right font-semibold text-champagne-300">{row.hours}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto pt-9">
                <p className="leading-relaxed text-sage-100">
                  Prefer to talk it through? Call us during opening hours and we will happily help you choose, no
                  obligation to book.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Button href={CONTACT.phoneHref} variant="champagne" className="min-h-11 w-full sm:w-auto">
                    <Phone aria-hidden="true" className="h-4 w-4" /> {CONTACT.phoneDisplay}
                  </Button>
                  <Button href={CONTACT.emailHref} variant="outlineLight" className="min-h-11 w-full [word-break:break-all] sm:w-auto">
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0" /> {CONTACT.email}
                  </Button>
                </div>
                <p className="mt-6 text-xs leading-relaxed text-sage-300/80">
                  Demo contact details for this concept website, replace with genuine details before launch.
                </p>
              </div>
            </aside>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Location / map ---------- */}
      <section aria-labelledby="visit-heading" className="bg-ivory-50 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Find us"
              title="In the quiet heart of the Garden District"
              headingId="visit-heading"
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10">
              <MapIllustration />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="faq-heading" className="texture-dots bg-sage-50 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              headingId="faq-heading"
              eyebrow="Questions"
              title="Before you visit"
              description="The things guests ask us most. Anything else, just ask."
            />
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <Reveal className="hidden lg:col-span-4 lg:block">
              <img
                src={IMAGES.faqImage}
                alt="A guest resting peacefully during a treatment at Verda"
                loading="lazy"
                className="sticky top-40 aspect-[3/4] w-full rounded-t-[9rem] rounded-b-[1.8rem] object-cover shadow-soft"
              />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-8">
              <FaqAccordion items={FAQS} />
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection
        image={IMAGES.heroElite}
        imageAlt=""
        title="Your calm is only a message away"
        description="Reach out today and we will help you find the treatment, and the moment, that fits how you feel right now."
      />
    </>
  );
}
