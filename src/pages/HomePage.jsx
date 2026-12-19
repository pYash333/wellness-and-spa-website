import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flower2,
  HeartHandshake,
  Leaf,
  Moon,
  Phone,
  Play,
  Quote,
  Sparkles,
  Star,
  Wind,
} from 'lucide-react';
import { IMAGES } from '../constants/images.js';
import { HOME_FEATURED } from '../constants/services.js';
import { TEAM } from '../constants/team.js';
import { FAQS, TESTIMONIALS } from '../constants/content.js';
import { CONTACT } from '../constants/site.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import Button from '../components/ui/Button.jsx';
import Container from '../components/common/Container.jsx';
import CTASection from '../components/common/CTASection.jsx';
import FaqAccordion from '../components/common/FaqAccordion.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import SplitHeading from '../components/common/SplitHeading.jsx';
import ServiceCard from '../components/cards/ServiceCard.jsx';
import TeamCard from '../components/cards/TeamCard.jsx';
import CircularText from '../components/motion/CircularText.jsx';
import VideoModal from '../components/common/VideoModal.jsx';
import Counter from '../components/motion/Counter.jsx';
import Magnetic from '../components/motion/Magnetic.jsx';
import Marquee from '../components/motion/Marquee.jsx';
import Parallax from '../components/motion/Parallax.jsx';

const MARQUEE_ITEMS = [
  'Swedish Massage',
  'Hot Stone Therapy',
  'Aromatherapy Rituals',
  'Botanical Facials',
  'Deep Tissue Massage',
  'Signature Rest Rituals',
];

const HERO_POINTS = [
  'Private treatment suites, never shared',
  'Appointments that run their full length',
  'Botanical oils blended for your skin',
  'Quiet-lounge rest time after every ritual',
];

const WHY_POINTS = [
  {
    icon: HeartHandshake,
    title: 'Personalised from the first minute',
    text: 'Every visit begins with a conversation, not a form. Your treatment is shaped around how you arrive, tense, tired, curious, or all three.',
  },
  {
    icon: Leaf,
    title: 'Botanical, considered ingredients',
    text: 'Warm plant oils and gentle botanical formulas, chosen with intention and never pushed on you as products to buy.',
  },
  {
    icon: Clock3,
    title: 'Unhurried, always',
    text: 'Appointments run to their full length, with time afterwards to rest. The next guest is never waiting at the door.',
  },
  {
    icon: Sparkles,
    title: 'A team that remembers you',
    text: 'Returning guests are welcomed like regulars, your preferences, pressure and favourite blend noted for next time.',
  },
];

const STATS = [
  { value: 17, suffix: '+', label: 'Signature treatments & rituals' },
  { value: 7, suffix: '+', label: 'Certified therapists on the team' },
  { value: 12, suffix: '+', label: 'Years caring for our guests' },
  { value: 25, suffix: 'k+', label: 'Treatments given since opening' },
];

const ABOUT_POINTS = [
  {
    icon: Leaf,
    title: 'Grounded in nature',
    text: 'Natural materials, living green, warm light, a space designed to lower your shoulders before treatment even begins.',
  },
  {
    icon: HeartHandshake,
    title: 'Care that listens first',
    text: 'No two guests arrive feeling the same way, so no two treatments are quite alike.',
  },
  {
    icon: Moon,
    title: 'Rest, taken seriously',
    text: 'Time after your treatment to simply be still, with herbal tea, is part of every booking.',
  },
];

const PHILOSOPHY_TAGS = [
  { icon: Wind, label: 'Slow down' },
  { icon: Leaf, label: 'Breathe deeply' },
  { icon: Moon, label: 'Rest completely' },
];

/* Dummy placeholder film for the philosophy play button (MDN CC0 sample). */
const DEMO_VIDEO_SRC = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

const AVATARS = [IMAGES.teamOne, IMAGES.teamTwo, IMAGES.teamThree];
const STARS = [0, 1, 2, 3, 4];

export default function HomePage() {
  usePageMeta(
    'Verda Spa & Wellness Sanctuary | A Modern Organic-Luxury Retreat',
    'Verda is a modern organic-luxury spa sanctuary offering restorative massage, hot stone rituals, aromatherapy and botanical facial care in a calm, light-filled retreat.',
  );

  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);
  const testimonial = TESTIMONIALS[testimonialIndex];
  const showTestimonial = (index) =>
    setTestimonialIndex((index + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <>
      {/* ==================== Hero ==================== */}
      <section className="relative isolate flex min-h-[46rem] items-end overflow-hidden bg-forest-950 lg:min-h-screen">
        <img
          src={IMAGES.heroMain}
          alt="A guest relaxing during a hot stone massage by candlelight, with warmed oils nearby"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/92 via-forest-950/45 to-forest-950/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/80 via-transparent to-transparent"
        />

        <Container className="relative pt-36 pb-16 sm:pb-20 lg:pb-24">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="animate-rise">
                <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.7rem] font-bold tracking-[0.2em] text-ivory-50 uppercase">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-champagne-300" />
                  A modern organic-luxury sanctuary
                </span>
              </p>

              <SplitHeading
                as="h1"
                type="words"
                immediate
                delay={180}
                className="mt-7 max-w-3xl font-display text-[2.9rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance text-ivory-50 sm:text-6xl lg:text-[4.6rem]"
              >
                Restore your sense of calm
              </SplitHeading>

              <p
                className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-ivory-100/85"
                style={{ animationDelay: '520ms' }}
              >
                Tucked away from the everyday rush, Verda is a light-filled retreat of warm stone, botanical oils and
                unhurried hands, where massage, facials and quiet rituals help you return to yourself.
              </p>

              <div
                className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
                style={{ animationDelay: '640ms' }}
              >
                <Magnetic strength={0.25}>
                  <Button to="/contact" variant="champagne" size="lg" icon>
                    Book an appointment
                  </Button>
                </Magnetic>
                <Button to="/services" variant="outlineLight" size="lg">
                  Explore treatments
                </Button>
              </div>

              <ul
                className="animate-rise mt-11 grid gap-x-10 gap-y-3 border-t border-white/15 pt-7 text-sm font-semibold text-ivory-100/90 sm:grid-cols-2"
                style={{ animationDelay: '760ms' }}
              >
                {HERO_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Sparkles aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-champagne-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social-proof plate */}
            <div className="animate-rise lg:col-span-5 lg:justify-self-end" style={{ animationDelay: '860ms' }}>
              <div className="glass w-full max-w-sm rounded-panel p-6 text-ivory-50 shadow-float sm:p-7">
                <p className="text-[0.7rem] font-bold tracking-[0.2em] text-champagne-200 uppercase">
                  Trusted by our guests
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <ul className="flex -space-x-3">
                    {AVATARS.map((src) => (
                      <li key={src}>
                        <img
                          src={src}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-ivory-50/80"
                        />
                      </li>
                    ))}
                    <li className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne-400 text-xs font-extrabold text-forest-950 ring-2 ring-ivory-50/80">
                      +7
                    </li>
                  </ul>
                  <p className="text-sm leading-tight">
                    <span className="block font-extrabold">
                      <Counter value={25} suffix="k+" />
                    </span>
                    <span className="block text-ivory-100/75">treatments given</span>
                  </p>
                </div>

                <div className="mt-6 flex items-end gap-4 border-t border-white/15 pt-5">
                  <p className="font-display text-5xl leading-none font-semibold tracking-[-0.03em]">4.9</p>
                  <p className="pb-1">
                    <span aria-hidden="true" className="flex gap-0.5 text-champagne-300">
                      {STARS.map((i) => (
                        <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                      ))}
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-ivory-100/75">
                      Average guest rating · illustrative
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Scroll cue sits in the wide-screen right margin, clear of the copy */}
        <span
          aria-hidden="true"
          className="animate-float absolute right-6 bottom-8 hidden flex-col items-center gap-3 text-[0.7rem] font-bold tracking-[0.3em] text-ivory-100/70 uppercase 2xl:flex 2xl:right-[max(1.5rem,calc((100vw-80rem)/2-3.5rem))]"
        >
          <span className="[writing-mode:vertical-rl]">Scroll</span>
          <span className="h-14 w-px bg-gradient-to-b from-ivory-100/70 to-transparent" />
        </span>
      </section>

      {/* ==================== Treatment ticker ==================== */}
      <section aria-label="Treatments offered at Verda" className="bg-forest-600 py-5">
        <Marquee
          items={MARQUEE_ITEMS}
          srLabel={`Treatments include ${MARQUEE_ITEMS.join(', ')}.`}
          itemClassName="font-display text-lg font-medium tracking-[-0.01em] text-ivory-50 sm:text-xl"
          separator={<Flower2 aria-hidden="true" className="h-4 w-4 shrink-0 text-champagne-300" />}
        />
      </section>

      {/* ==================== About preview ==================== */}
      <section className="texture-dots relative overflow-hidden bg-ivory-50 py-20 sm:py-28">
        <Container className="grid items-center gap-20 lg:grid-cols-2">
          <Reveal direction="left" className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 h-full w-full rounded-panel border border-sage-300/60 sm:-top-6 sm:-left-6"
            />
            <img
              src={IMAGES.aboutTwo}
              alt="A guest reclining in a robe during a peaceful spa treatment"
              loading="lazy"
              className="relative aspect-[4/5] w-full max-w-lg rounded-panel object-cover shadow-soft"
            />
            <Parallax speed={0.2} className="absolute right-0 -bottom-12 w-[46%] lg:-right-8">
              <img
                src={IMAGES.whyChooseOne}
                alt="Close view of a guest&rsquo;s serene face resting near fresh flowers"
                loading="lazy"
                className="arch w-full object-cover shadow-float ring-8 ring-ivory-50"
              />
            </Parallax>

            <a
              href={CONTACT.phoneHref}
              className="absolute top-4 left-4 z-10 flex items-center gap-3 rounded-full bg-forest-600 py-2 pr-6 pl-2 text-ivory-50 shadow-float transition-colors hover:bg-forest-700 sm:top-5 sm:left-5"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory-50 text-forest-700"
              >
                <Phone className="h-5 w-5" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block text-[0.7rem] font-bold tracking-[0.16em] text-champagne-200 uppercase">
                  Call us
                </span>
                <span className="block font-bold">{CONTACT.phoneDisplay}</span>
              </span>
            </a>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Welcome to Verda"
              title="A sanctuary where nature sets the pace"
              description="Verda began with a simple frustration: spa visits that felt rushed, noisy and transactional. So we built the opposite, a calm, considered space where time is measured in breaths, not appointments."
            />

            <Reveal stagger={0.12} delay={120} as="ul" className="mt-9 space-y-6">
              {ABOUT_POINTS.map((item) => (
                <li key={item.title} className="group flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sage-100 text-forest-700 ring-1 ring-sage-200 transition-colors duration-500 group-hover:bg-forest-600 group-hover:text-ivory-50"
                  >
                    <item.icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-forest-950">
                      {item.title}
                    </span>
                    <span className="mt-1 block leading-relaxed">{item.text}</span>
                  </span>
                </li>
              ))}
            </Reveal>

            <Reveal delay={200} className="mt-10">
              <Button to="/about" variant="outline" size="lg" icon>
                Our story
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ==================== Stats band ==================== */}
      <section className="bg-sage-100 py-14 sm:py-16">
        <Container>
          <Reveal stagger={0.1} className="grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-2 text-center lg:border-r lg:border-sage-300/70 lg:last:border-r-0">
                <p className="font-display text-5xl font-semibold tracking-[-0.03em] text-forest-700 sm:text-[3.4rem]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mx-auto mt-2 max-w-[14rem] text-sm leading-relaxed font-semibold text-forest-800/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* ==================== Featured services ==================== */}
      <section className="texture-grain relative overflow-hidden bg-forest-950 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-forest-600/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-24 h-[24rem] w-[24rem] rounded-full bg-champagne-500/10 blur-3xl"
        />

        <Container className="relative">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <SectionHeading
              align="left"
              tone="light"
              eyebrow="Featured rituals"
              title="Treatments to restore, release & renew"
              description="Start with the rituals our guests return for most, each one personalised on the day, never rushed off a conveyor belt."
            />
            <Reveal delay={200} className="hidden sm:block">
              <Button to="/services" variant="outlineLight" icon>
                View all treatments
              </Button>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {HOME_FEATURED.map((service, index) => (
              <Reveal key={service.id} delay={index * 110} className="h-full">
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="mt-10 text-center sm:hidden">
            <Button to="/services" variant="outlineLight" icon>
              View all treatments
            </Button>
          </Reveal>

          <Reveal
            delay={160}
            className="mt-14 flex flex-col items-center justify-between gap-6 rounded-panel border border-white/12 bg-white/5 px-7 py-6 backdrop-blur sm:flex-row"
          >
            <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-ivory-100">
              <span className="font-semibold">
                Trusted by <span className="font-extrabold text-champagne-300">40,000+</span> visits
              </span>
              <span aria-hidden="true" className="hidden h-5 w-px bg-white/20 sm:block" />
              <span aria-hidden="true" className="flex gap-0.5 text-champagne-300">
                {STARS.map((i) => (
                  <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <span className="font-bold">4.9/5</span>
            </p>
            <Button to="/contact" variant="light" icon>
              Reserve your ritual
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* ==================== Why Verda ==================== */}
      <section className="bg-ivory-100 py-20 sm:py-28">
        <Container className="grid items-start gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="relative">
              <img
                src={IMAGES.whyChooseTwo}
                alt="A serene guest enjoying quiet moments during a wellness treatment"
                loading="lazy"
                className="arch-soft aspect-[3/4] w-full object-cover shadow-soft"
              />
              <p className="absolute -bottom-6 left-4 max-w-[16rem] rounded-card bg-forest-900 px-6 py-5 font-serif text-lg leading-snug text-ivory-50 italic shadow-float sm:left-8">
                &ldquo;Rest is not a reward. It is the treatment.&rdquo;
              </p>
              <div className="absolute top-6 -right-3 rounded-card bg-champagne-400 px-5 py-4 text-center text-forest-950 shadow-float sm:-right-6">
                <span className="block font-display text-3xl leading-none font-extrabold tracking-[-0.03em]">
                  <Counter value={12} suffix="+" />
                </span>
                <span className="mt-1 block text-[0.7rem] font-bold tracking-[0.16em] uppercase">Years of care</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pl-4">
            <SectionHeading align="left" eyebrow="Why Verda" title="Considered care, in every detail" />

            <div className="mt-6 divide-y divide-sand-200">
              {WHY_POINTS.map((point, index) => (
                <Reveal key={point.title} delay={index * 90}>
                  <div className="group flex gap-5 py-6 sm:gap-7">
                    <span aria-hidden="true" className="font-serif text-xl text-champagne-500 italic">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-forest-700 ring-1 ring-sand-200 transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-forest-600 group-hover:text-ivory-50 group-hover:ring-forest-600"
                    >
                      <point.icon className="h-5.5 w-5.5" strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="block font-display text-2xl font-semibold tracking-[-0.025em] text-forest-950">
                        {point.title}
                      </span>
                      <span className="mt-1.5 block max-w-xl leading-relaxed">{point.text}</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ==================== Philosophy band ==================== */}
      <section className="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-forest-950">
        <img
          src={IMAGES.introVideoBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/95 via-forest-950/45 to-forest-950/25"
        />

        <div className="absolute inset-x-0 top-16 flex justify-end pr-6 sm:top-20 sm:pr-10 lg:inset-0 lg:items-end lg:justify-end lg:p-0 lg:pr-[8%] lg:pb-40">
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            aria-label="Play demo video: Our philosophy • Our philosophy •"
            aria-haspopup="dialog"
            className="group relative flex h-32 w-32 cursor-pointer items-center justify-center rounded-full text-ivory-50 transition-transform duration-500 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-300 sm:h-40 sm:w-40"
          >
            <CircularText text="Our philosophy" className="absolute inset-0 text-ivory-50/85" pathId="philosophy-ring" />
            <span
              aria-hidden="true"
              className="animate-pulse-ring absolute h-16 w-16 rounded-full border border-ivory-50/50 sm:h-20 sm:w-20"
            />
            <span className="glass flex h-16 w-16 items-center justify-center rounded-full transition-colors duration-500 group-hover:bg-ivory-50/25 sm:h-20 sm:w-20">
              <Play aria-hidden="true" className="h-6 w-6 translate-x-0.5" fill="currentColor" strokeWidth={0} />
            </span>
          </button>
        </div>

        <Container className="relative z-10 py-16 sm:py-24">
          <Reveal>
            <p className="flex items-center gap-3 text-[0.7rem] font-bold tracking-[0.28em] text-champagne-300 uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-champagne-300/70" /> Our philosophy
            </p>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-6 max-w-3xl font-display text-[2.1rem] leading-[1.14] font-semibold tracking-[-0.03em] text-balance text-ivory-50 sm:text-5xl">
              Wellness is not an escape from life, but a return to it.
            </p>
          </Reveal>
          <Reveal delay={160} stagger={0.1} as="ul" className="mt-10 flex flex-wrap gap-3">
            {PHILOSOPHY_TAGS.map((item) => (
              <li
                key={item.label}
                className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-bold text-ivory-50"
              >
                <item.icon aria-hidden="true" className="h-4.5 w-4.5 text-champagne-300" /> {item.label}
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        title="Our philosophy, a moment of calm"
        description="A short dummy film standing in for the Verda brand movie."
        src={DEMO_VIDEO_SRC}
        poster={IMAGES.introVideoBg}
      />

      {/* ==================== Team preview ==================== */}
      <section className="texture-dots bg-ivory-50 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Meet your therapists"
            title="Hands you can trust, care you can feel"
            description="A small, dedicated team, because being known by the person treating you changes everything."
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, index) => (
              <Reveal key={member.id} delay={index * 120}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={160} className="mt-12 text-center">
            <Button to="/team" variant="outline" size="lg" icon>
              Meet the whole team
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* ==================== Testimonials ==================== */}
      <section className="texture-grain relative isolate overflow-hidden bg-forest-900 py-20 sm:py-28">
        <img
          src={IMAGES.testimonialBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-900/75" />

        <Container className="max-w-4xl text-center">
          <SectionHeading tone="light" eyebrow="Guest words" title="Quiet praise, deeply felt" />

          <div aria-live="polite">
            <figure key={testimonialIndex} className="animate-rise mt-12">
              <Quote
                aria-hidden="true"
                className="mx-auto h-10 w-10 text-champagne-400"
                fill="currentColor"
                strokeWidth={0}
              />
              <blockquote className="mx-auto mt-6 max-w-3xl font-serif text-2xl leading-snug font-medium text-balance text-ivory-50 italic sm:text-[2rem]">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-7">
                <span className="block font-bold tracking-wide text-ivory-50">{testimonial.name}</span>
                <span className="mt-1 block text-xs font-semibold tracking-[0.14em] text-sage-300 uppercase">
                  {testimonial.detail}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => showTestimonial(testimonialIndex - 1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ivory-50 ring-1 ring-white/30 transition-all hover:bg-ivory-50 hover:text-forest-900"
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1">
              {TESTIMONIALS.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setTestimonialIndex(index)}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={index === testimonialIndex || undefined}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center hover:[&>span]:bg-white/70"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2.5 rounded-full transition-all duration-300 ${index === testimonialIndex ? 'w-8 bg-champagne-400' : 'w-2.5 bg-white/35'}`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => showTestimonial(testimonialIndex + 1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-ivory-50 ring-1 ring-white/30 transition-all hover:bg-ivory-50 hover:text-forest-900"
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-8 text-xs font-semibold tracking-[0.14em] text-sage-300/80 uppercase">
            Illustrative demo testimonials
          </p>
        </Container>
      </section>

      {/* ==================== FAQ ==================== */}
      <section className="bg-ivory-50 py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Good to know"
              title="Questions, answered before you ask"
              description="The things guests most often want to know before a first visit. Anything else, just ask."
            />
            <Reveal delay={140} className="mt-8">
              <Button to="/contact" variant="primary" size="lg" icon>
                Ask us anything
              </Button>
            </Reveal>
          </div>
          <Reveal delay={120} className="lg:col-span-7">
            <FaqAccordion items={FAQS.slice(0, 5)} />
          </Reveal>
        </Container>
      </section>

      {/* ==================== Appointment CTA ==================== */}
      <CTASection
        image={IMAGES.appointment}
        imageAlt="A guest relaxing during a hot stone treatment beside the spa pool"
        title="Your moment of calm is waiting"
        description="Whether you are booking for yourself, surprising someone you love, or simply curious, begin with a conversation. We will take care of the rest."
      />
    </>
  );
}
