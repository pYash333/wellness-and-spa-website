import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from '../ui/SocialIcons.jsx';
import { CONTACT, DEMO_NOTICE, FOOTER_EXPLORE_LINKS, OPENING_HOURS, SITE_DESCRIPTION } from '../../constants/site.js';
import { SERVICES } from '../../constants/services.js';
import Container from '../common/Container.jsx';
import Logo from '../ui/Logo.jsx';

const SOCIALS = [
  { label: 'Verda on Instagram (external)', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { label: 'Verda on Facebook (external)', href: 'https://www.facebook.com/', Icon: FacebookIcon },
  { label: 'Verda on LinkedIn (external)', href: 'https://www.linkedin.com/', Icon: LinkedinIcon },
  { label: 'Verda on YouTube (external)', href: 'https://www.youtube.com/', Icon: YoutubeIcon },
];

/** Premium dark footer: brand, exploration, treatments and visit details. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-sage-100">
      {/* Oversized ghost arch, a quiet nod to the logomark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="pointer-events-none absolute -top-24 -right-16 h-[26rem] w-[26rem] opacity-[0.07]"
      >
        <path d="M9 43V21c0-9 7-16 15-16s15 7 15 16v22" fill="none" stroke="#F8F6EA" strokeWidth="1.4" />
        <path d="M17 43V23c0-5 3.2-9 7-9s7 4 7 9v20" fill="none" stroke="#F8F6EA" strokeWidth="1.2" />
      </svg>

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,3fr)_minmax(0,4fr)]">
          <div>
            <Link to="/" className="inline-flex min-h-11 items-center">
              <Logo tone="light" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-sage-200/90">{SITE_DESCRIPTION}</p>
            <div className="mt-7 flex gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-sage-100 ring-1 ring-white/20 transition-all hover:bg-champagne-400 hover:text-forest-950 hover:ring-champagne-400"
                >
                  <Icon aria-hidden="true" className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Explore Verda">
            <h3 className="text-xs font-bold tracking-[0.28em] text-champagne-300 uppercase">Explore</h3>
            <ul className="mt-2 space-y-1">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className="block py-2.5 text-sage-200/90 transition-colors hover:text-champagne-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Treatments">
            <h3 className="text-xs font-bold tracking-[0.28em] text-champagne-300 uppercase">Treatments</h3>
            <ul className="mt-2 space-y-1">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link to="/services" className="block py-2.5 text-sage-200/90 transition-colors hover:text-champagne-300">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold tracking-[0.28em] text-champagne-300 uppercase">Visit us</h3>
            <address className="mt-5 space-y-4 text-sage-200/90 not-italic">
              <p className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-champagne-400" />
                <span>
                  {CONTACT.addressLines[0]}
                  <br />
                  {CONTACT.addressLines[1]}
                </span>
              </p>
              <p>
                <a href={CONTACT.phoneHref} className="flex min-h-11 items-center gap-3 transition-colors hover:text-champagne-300">
                  <Phone aria-hidden="true" className="h-4.5 w-4.5 shrink-0 text-champagne-400" /> {CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={CONTACT.emailHref} className="flex min-h-11 items-center gap-3 transition-colors hover:text-champagne-300">
                  <Mail aria-hidden="true" className="h-4.5 w-4.5 shrink-0 text-champagne-400" /> {CONTACT.email}
                </a>
              </p>
              <p className="flex items-start gap-3">
                <Clock aria-hidden="true" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-champagne-400" />
                <span>
                  {OPENING_HOURS.map((row) => `${row.days}: ${row.hours}`).join(' · ')}
                </span>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-sm text-sage-300/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Verda Spa &amp; Wellness Sanctuary. All rights reserved.</p>
          <p className="max-w-md text-xs leading-relaxed">{DEMO_NOTICE}</p>
        </div>
      </Container>
    </footer>
  );
}
