import { Briefcase } from 'lucide-react';
import { IMAGES } from '../constants/images.js';
import { TEAM } from '../constants/team.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import Button from '../components/ui/Button.jsx';
import Container from '../components/common/Container.jsx';
import PageHero from '../components/common/PageHero.jsx';
import Reveal from '../components/common/Reveal.jsx';
import SectionHeading from '../components/common/SectionHeading.jsx';
import TeamCard from '../components/cards/TeamCard.jsx';

const PERSONAL_CARE_STEPS = [
  {
    title: 'We listen first',
    text: 'Your first visit starts with conversation: how you slept, where you carry tension, what “feeling better” would actually look like.',
  },
  {
    title: 'We tailor the details',
    text: 'Oil blend, pressure, room warmth, music or silence, small choices, made with you, that change everything.',
  },
  {
    title: 'We treat, then we check',
    text: 'During the treatment we keep checking in. More pressure here? Slower there? Your comfort steers the session.',
  },
  {
    title: 'We remember for next time',
    text: 'Your preferences are noted so your next visit begins where the last one left off, no need to explain yourself twice.',
  },
];

export default function TeamPage() {
  usePageMeta(
    'Our Team | Verda Spa & Wellness Sanctuary',
    'Meet the therapists behind Verda: Amara Linden, Sofia Reyes and Grace Okafor, a small, dedicated team devoted to personalised, unhurried care.',
  );

  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind the calm"
        description="Three therapists, one shared belief: being known by the person treating you is part of the treatment."
        image={IMAGES.storyRoyal}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Team' }]}
      />

      {/* ---------- Introduction ---------- */}
      <section className="bg-ivory-50 py-20 sm:py-24">
        <Container className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Our experts"
              title="Small team. Deep expertise. One promise."
              description="We deliberately stay small. It means the person who treats you is the person who remembers you, your shoulders, your skin, your favourite blend, and the fact that you prefer quiet rooms."
            />
          </Reveal>
          <Reveal delay={130} className="lg:col-span-5">
            <p className="border-l-2 border-champagne-400 pl-6 font-serif text-xl leading-relaxed text-forest-800 italic">
              “No two guests arrive feeling the same way. No two treatments we give are quite alike.”
            </p>
            <p className="mt-3 pl-6 text-sm font-bold tracking-[0.16em] text-body uppercase">Amara Linden · Founder</p>
          </Reveal>
        </Container>
      </section>

      {/* ---------- Experts ---------- */}
      <section aria-label="Our experts" className="texture-dots bg-sage-50 py-20 sm:py-24">
        <Container>
          <div className="space-y-8">
            {TEAM.map((member, index) => (
              <Reveal key={member.id} delay={index * 60}>
                <TeamCard member={member} layout="row" reverse={index % 2 === 1} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-center text-sm">
            Illustrative demo profiles for this concept website, photographs and biographies shown for demonstration.
          </p>
        </Container>
      </section>

      {/* ---------- Personalised care approach ---------- */}
      <section className="bg-ivory-50 py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div aria-hidden="true" className="absolute -bottom-5 -left-5 h-full w-full rounded-panel border border-champagne-400/50" />
              <img
                src={IMAGES.galleryTwo}
                alt="A therapist preparing a calm, private treatment room"
                loading="lazy"
                className="relative aspect-[4/5] w-full rounded-panel object-cover shadow-soft"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Our approach"
                title="Personalised care is a process, not a perk"
                description="It starts before you arrive and continues after you leave. Here is how every treatment at Verda unfolds."
              />
            </Reveal>
            <ol className="mt-10 space-y-7">
              {PERSONAL_CARE_STEPS.map((step, index) => (
                <Reveal key={step.title} as="li" delay={index * 90} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-900 font-serif text-base text-champagne-300 italic"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-forest-950">{step.title}</h3>
                    <p className="mt-1.5 max-w-lg leading-relaxed">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ---------- Join our team ---------- */}
      <section className="bg-ivory-50 pb-20 sm:pb-28">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-champagne-100 px-8 py-14 ring-1 ring-champagne-200 sm:px-14 sm:py-16">
              <svg
                aria-hidden="true"
                viewBox="0 0 48 48"
                className="pointer-events-none absolute -right-10 -bottom-16 h-72 w-72 text-champagne-400/30"
              >
                <path d="M9 43V21c0-9 7-16 15-16s15 7 15 16v22" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <path d="M24 43V31" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M24 34.5c-5 0-8.3-2.8-8.8-7.7 4.9.3 8 3 8.8 7.7Z" fill="currentColor" />
                <path d="M24 30c5 0 8.3-2.8 8.8-7.7-4.9.3-8 3-8.8 7.7Z" fill="currentColor" />
              </svg>
              <div className="relative max-w-2xl">
                <p className="flex items-center gap-3 text-xs font-bold tracking-[0.28em] text-champagne-700 uppercase">
                  <Briefcase aria-hidden="true" className="h-4.5 w-4.5" /> Join our team
                </p>
                <h2 className="mt-4 font-display text-4xl leading-tight font-semibold tracking-[-0.025em] text-balance text-forest-950 sm:text-5xl">
                  Do calm work, with people who love it
                </h2>
                <p className="mt-5 leading-relaxed sm:text-lg">
                  We are always glad to meet thoughtful therapists who believe in unhurried care as much as we do. If
                  that sounds like you, introduce yourself, tell us about your training, your favourite treatment to
                  give, and the kind of guest you love treating.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button to="/contact" variant="primary" size="lg" icon>Introduce yourself</Button>
                  <Button to="/services" variant="outline" size="lg">
                    See treatments first
                  </Button>
                </div>
                <p className="mt-5 text-sm">Demonstration content, greetings via the contact page are illustrative.</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
