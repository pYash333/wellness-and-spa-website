import { Compass, Feather, Gem, Heart, Leaf, Sprout } from 'lucide-react';
import { IMAGES } from '../constants/images.js';
import { TEAM } from '../constants/team.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import Button from '../components/ui/Button.jsx';
import Container from '../components/common/Container.jsx';
import CTASection from '../components/common/CTASection.jsx';
import PageHero from '../components/common/PageHero.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import TeamCard from '../components/cards/TeamCard.jsx';

const CHAPTERS = [
  {
    numeral: 'I',
    title: 'A restless beginning',
    text: 'Verda started with a familiar feeling: shoulders permanently around your ears, a mind that would not switch off, and spa days that ended before they had properly begun. Our founder, Amara, kept a notebook of what a truly restful visit would look like, unhurried, human, quiet.',
  },
  {
    numeral: 'II',
    title: 'The first sanctuary room',
    text: 'One calm room, one treatment table, and a promise: appointments would run to their full length, and nobody would be sold anything on the way out. Word travelled the way it always does, over coffee, between friends.',
  },
  {
    numeral: 'III',
    title: 'An apothecary of our own',
    text: 'As our treatments grew, so did our botanical blends. Oils are still mixed in small batches, chosen with each guest on the day rather than decanted from a shelf of identical bottles.',
  },
  {
    numeral: 'IV',
    title: 'Verda today',
    text: 'Today Verda is a small sanctuary of private suites and quiet corners, run by the same founding promise: listen first, treat gently, and let rest happen at its own pace.',
  },
];

const VALUES = [
  { icon: Feather, title: 'Slowness', text: 'Time is a treatment ingredient. We protect it in every booking, every blend and every conversation.' },
  { icon: Heart, title: 'Honesty', text: 'Clear guidance about what will help, what will not, and what you can skip entirely. No pressure, ever.' },
  { icon: Gem, title: 'Craft', text: 'Skilled hands, considered ingredients and rooms prepared with care, small details, seriously meant.' },
  { icon: Leaf, title: 'Nature', text: 'Plant-based formulas and a space full of living green, because calm is easier where nature is welcome.' },
];

const JOURNEY_STEPS = [
  { title: 'Arrive & exhale', text: 'Herbal tea, a warm welcome, and a few minutes to let the outside world fall away.' },
  { title: 'A short conversation', text: 'How you are feeling today shapes your treatment, never the other way round.' },
  { title: 'Your ritual', text: 'Warm oils, heated stones or a botanical facial, paced entirely around you.' },
  { title: 'Rest, then return', text: 'Stillness in the quiet lounge afterwards is part of the treatment, not an afterthought.' },
];

const AT_A_GLANCE = [
  { value: '6', label: 'Signature treatments' },
  { value: '3', label: 'Resident therapists' },
  { value: '12', label: 'Botanical oil blends' },
  { value: '7', label: 'Days a week, always unhurried' },
];

export default function AboutPage() {
  usePageMeta(
    'About Us | Verda Spa & Wellness Sanctuary',
    'The story behind Verda: a modern organic-luxury sanctuary built on slowness, botanical craft and genuinely personalised care.',
  );

  return (
    <>
      <PageHero
        eyebrow="About Verda"
        title="Rooted in nature, grown with intention"
        description="A small sanctuary with a simple philosophy: listen first, treat gently, and let rest happen at its own pace."
        image={IMAGES.whyChooseElite}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* ---------- Introduction ---------- */}
      <section className="bg-ivory-50 py-20 sm:py-28">
        <Container>
          <Reveal>
            <p className="mx-auto max-w-4xl text-center font-serif text-[1.7rem] leading-snug font-medium text-balance text-forest-900 italic sm:text-4xl">
              “We believe rest is not the absence of activity, but the presence of{' '}
              <span className="text-champagne-700 not-italic">care</span>, skilled hands, warm botanicals and enough
              time to actually let go.”
            </p>
            <p className="mt-6 text-center text-sm font-bold tracking-[0.2em] text-forest-700 uppercase">
              Amara Linden · Founder
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <img
                src={IMAGES.aboutTwo}
                alt="A guest reclining peacefully during a Verda treatment"
                loading="lazy"
                className="h-full min-h-[22rem] w-full rounded-panel object-cover shadow-soft"
              />
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <Reveal delay={120} className="h-full">
                <img
                  src={IMAGES.aboutThree}
                  alt="A guest resting with eyes closed during a calming ritual"
                  loading="lazy"
                  className="h-full max-h-72 w-full rounded-panel object-cover shadow-soft lg:max-h-none"
                />
              </Reveal>
              <Reveal delay={220} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-panel bg-forest-900 p-8 text-ivory-50 shadow-soft">
                  <Sprout aria-hidden="true" className="h-9 w-9 text-champagne-300" strokeWidth={1.5} />
                  <p className="mt-8 font-serif text-2xl leading-snug font-medium italic">
                    Small on purpose. Verda will always be a sanctuary, never a conveyor belt.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Our story ---------- */}
      <section className="texture-dots bg-ivory-100 py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-40">
              <SectionHeading
                align="left"
                eyebrow="Our story"
                title="How a quiet idea took root"
                description="Four chapters, one promise that has never changed: nobody here is in a hurry, and neither are you."
              />
              <img
                src={IMAGES.storyElite}
                alt="A tranquil treatment space at Verda"
                loading="lazy"
                className="mt-9 hidden aspect-[4/3] w-full rounded-card object-cover shadow-soft lg:block"
              />
            </div>
          </Reveal>
          <ol className="lg:col-span-8">
            {CHAPTERS.map((chapter, index) => (
              <Reveal
                key={chapter.numeral}
                as="li"
                delay={index * 80}
                className="relative flex gap-6 border-t border-sand-300/70 py-10 first:border-t-0 first:pt-2 sm:gap-10"
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white font-serif text-lg text-champagne-700 italic ring-1 ring-sand-300"
                >
                  {chapter.numeral}
                </span>
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-forest-950">{chapter.title}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed">{chapter.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- Philosophy & mission ---------- */}
      <section className="bg-ivory-50 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Philosophy & mission"
              title="Two ideas we return to daily"
              description="Everything at Verda, the blends we mix, the rooms we keep, the appointments we space out, traces back to these."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <article className="h-full rounded-panel bg-forest-950 p-9 text-ivory-50 shadow-soft sm:p-12">
                <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-champagne-300 ring-1 ring-white/15">
                  <Compass className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-7 font-display text-3xl font-semibold tracking-[-0.025em] text-ivory-50">Our philosophy</h3>
                <p className="mt-4 leading-relaxed text-sage-100">
                  The body already knows how to rest, it has simply forgotten, under layers of hurry. Our work is not
                  to fix you, but to create the conditions in which you can settle: warmth, skilled touch, botanical
                  scent and unembarrassed amounts of time.
                </p>
                <p className="mt-5 font-serif text-xl text-champagne-300 italic">Slow down to come back to yourself.</p>
              </article>
            </Reveal>
            <Reveal delay={140} className="h-full">
              <article className="h-full rounded-panel bg-champagne-100 p-9 ring-1 ring-champagne-200 sm:p-12">
                <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest-800 ring-1 ring-champagne-300">
                  <Sprout className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-7 font-display text-3xl font-semibold tracking-[-0.025em] text-forest-950">Our mission</h3>
                <p className="mt-4 leading-relaxed">
                  To offer genuinely restorative care, personalised to the person in front of us, in a space that
                  honours nature as much as the guest. Small, sincere and unhurried, today, and as we grow.
                </p>
                <p className="mt-5 font-serif text-xl text-forest-700 italic">Care that listens first.</p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Vision & values ---------- */}
      <section className="bg-white py-20 ring-1 ring-sand-200 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Vision & values"
              title="What we hold dear"
              description="Our vision is simple: a sanctuary in every neighbourhood where rest is treated as essential care, not a luxury afterthought. These values get us there."
            />
          </Reveal>
          <div className="mt-12 divide-y divide-sand-200 border-y border-sand-200">
            {VALUES.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="group grid items-center gap-3 py-7 transition-colors sm:grid-cols-[3rem_minmax(0,3fr)_minmax(0,5fr)] sm:gap-8">
                  <value.icon aria-hidden="true" className="hidden h-7 w-7 text-champagne-700 sm:block" strokeWidth={1.5} />
                  <h3 className="flex items-baseline gap-3 font-display text-2xl font-semibold tracking-[-0.025em] text-forest-950 sm:text-3xl">
                    <span aria-hidden="true" className="font-serif text-base text-champagne-500 italic sm:hidden">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {value.title}
                  </h3>
                  <p className="max-w-2xl leading-relaxed">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- The Verda journey ---------- */}
      <section className="relative isolate overflow-hidden bg-forest-950 py-20 sm:py-28">
        <img
          src={IMAGES.benefitImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-40"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-forest-950/72" />
        <Container>
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="The Verda journey"
              title="What makes our experience unique"
              description="Four movements, the same at every visit, a rhythm our guests come to rely on."
            />
          </Reveal>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {JOURNEY_STEPS.map((step, index) => (
              <Reveal
                key={step.title}
                as="li"
                delay={index * 100}
                className="h-full rounded-card bg-white/8 p-7 ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white/12"
              >
                <span aria-hidden="true" className="font-serif text-3xl text-champagne-300 italic">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] text-ivory-50">{step.title}</h3>
                <p className="mt-2.5 leading-relaxed text-sage-100">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- At a glance ---------- */}
      <section className="bg-ivory-50 py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Verda at a glance" title="Small numbers, on purpose" />
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-y-10 lg:grid-cols-4">
            {AT_A_GLANCE.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 90}>
                <div className="text-center">
                  <p className="font-display text-5xl font-semibold tracking-[-0.025em] text-forest-950 sm:text-6xl">{stat.value}</p>
                  <p className="mx-auto mt-3 max-w-[10rem] text-xs leading-relaxed font-bold tracking-[0.16em] text-body uppercase">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm">
            Illustrative figures for this demo concept, kept deliberately small, because staying small is the point.
          </p>
        </Container>
      </section>

      {/* ---------- Team preview ---------- */}
      <section className="texture-dots bg-sage-50 py-20 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="The people"
              title="A small team, entirely devoted"
              description="You will be looked after by the same familiar faces at every visit, that continuity is part of the treatment."
            />
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, index) => (
              <Reveal key={member.id} delay={index * 120}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={160} className="mt-12 text-center">
            <Button to="/team" variant="outline" size="lg" icon>Meet the team</Button>
          </Reveal>
        </Container>
      </section>

      <CTASection
        image={IMAGES.storyRoyal}
        imageAlt=""
        title="Come and feel what slow feels like"
        description="We would love to welcome you. Book a treatment, or simply message us with a question, there is no obligation either way."
      />
    </>
  );
}
