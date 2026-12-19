import { Mail } from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from '../ui/SocialIcons.jsx';
import { CONTACT } from '../../constants/site.js';
import { cn } from '../../utils/cn.js';

const SOCIAL_CLASSES =
  'flex h-11 w-11 items-center justify-center rounded-full ring-1 transition-all duration-300 hover:-translate-y-0.5';

/**
 * Team member presentation.
 * - `preview` (homepage): arch portrait whose caption plate lifts in on hover.
 * - `row` (Team page): editorial alternating row with bio, expertise and socials.
 */
export default function TeamCard({ member, layout = 'preview', reverse = false }) {
  if (layout === 'row') {
    return (
      <article
        className={cn(
          'grid items-center gap-8 rounded-panel bg-white p-6 ring-1 ring-sand-200 sm:p-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12',
          reverse && 'md:[&>*:first-child]:order-2',
        )}
      >
        <div className="arch-soft relative mx-auto w-full max-w-sm overflow-hidden bg-gradient-to-b from-sage-100 to-sage-200 pt-5">
          <img
            src={member.image}
            alt={member.imageAlt}
            loading="lazy"
            className="aspect-[3/4] h-full w-full object-cover object-[50%_10%]"
          />
        </div>
        <div>
          <p className="text-[0.7rem] font-bold tracking-[0.2em] text-champagne-700 uppercase">{member.role}</p>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-forest-950 sm:text-4xl">
            {member.name}
          </h3>
          <p className="mt-4 max-w-xl leading-relaxed">{member.bio}</p>
          <p className="mt-6 text-[0.7rem] font-bold tracking-[0.2em] text-forest-700 uppercase">Areas of expertise</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {member.expertise.map((skill) => (
              <li
                key={skill}
                className="rounded-full bg-sage-100 px-4 py-1.5 text-sm font-semibold text-forest-800 ring-1 ring-sage-200 transition-colors hover:bg-sage-200"
              >
                {skill}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex items-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} on Instagram (external)`}
              className={cn(SOCIAL_CLASSES, 'text-forest-700 ring-sand-300 hover:bg-forest-600 hover:text-ivory-50 hover:ring-forest-600')}
            >
              <InstagramIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} on LinkedIn (external)`}
              className={cn(SOCIAL_CLASSES, 'text-forest-700 ring-sand-300 hover:bg-forest-600 hover:text-ivory-50 hover:ring-forest-600')}
            >
              <LinkedinIcon className="h-4.5 w-4.5" />
            </a>
            <a
              href={CONTACT.emailHref}
              aria-label={`Email ${member.name} via Verda`}
              className={cn(SOCIAL_CLASSES, 'text-forest-700 ring-sand-300 hover:bg-forest-600 hover:text-ivory-50 hover:ring-forest-600')}
            >
              <Mail aria-hidden="true" className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative">
      <div className="arch-soft relative overflow-hidden bg-gradient-to-b from-sage-100 to-sage-200 pt-7 ring-1 ring-sage-200 transition-shadow duration-500 group-hover:shadow-float">
        <img
          src={member.image}
          alt={member.imageAlt}
          loading="lazy"
          className="aspect-[3/4] h-full w-full origin-[50%_10%] object-cover object-[50%_10%] transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        {/* Caption plate rises in over the portrait on hover */}
        <div className="absolute inset-x-4 bottom-4 translate-y-4 rounded-card bg-ivory-50/92 px-5 py-4 text-center opacity-0 shadow-lift backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <p className="flex items-center justify-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} on Instagram (external)`}
              className={cn(SOCIAL_CLASSES, 'text-forest-700 ring-sand-300 hover:bg-forest-600 hover:text-ivory-50')}
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label={`${member.name} on LinkedIn (external)`}
              className={cn(SOCIAL_CLASSES, 'text-forest-700 ring-sand-300 hover:bg-forest-600 hover:text-ivory-50')}
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </p>
        </div>
      </div>

      <h3 className="mt-6 text-center font-display text-2xl font-semibold tracking-[-0.02em] text-forest-950">
        {member.name}
      </h3>
      <p className="mt-1.5 text-center text-[0.7rem] font-bold tracking-[0.2em] text-champagne-700 uppercase">
        {member.role}
      </p>
    </article>
  );
}
