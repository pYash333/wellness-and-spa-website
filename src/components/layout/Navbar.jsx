import { useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { CONTACT, NAV_LINKS } from '../../constants/site.js';
import { useDisclosure } from '../../hooks/useDisclosure.js';
import { useScrolled } from '../../hooks/useScrolled.js';
import { cn } from '../../utils/cn.js';
import Container from '../common/Container.jsx';
import Magnetic from '../motion/Magnetic.jsx';
import Button from '../ui/Button.jsx';
import Logo from '../ui/Logo.jsx';

/**
 * Floating header: a glass pill that rides over the hero and condenses into a
 * solid cream bar once the page is scrolled. Mobile opens a full-screen panel
 * whose links cascade in.
 */
export default function Navbar() {
  const { isOpen, close, toggle } = useDisclosure(false);
  const scrolled = useScrolled(40);
  const { pathname } = useLocation();

  // Solid treatment whenever the pill is off the hero, or the panel is open.
  const solid = scrolled || isOpen;

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  // Freeze the page behind the mobile panel, including momentum scrolling.
  useEffect(() => {
    const lenis = window.__lenis;
    if (isOpen) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      <Container className="pt-3 sm:pt-5">
        <nav
          aria-label="Main navigation"
          className={cn(
            'relative flex items-center justify-between gap-4 rounded-full px-3 py-2.5 transition-all duration-500 sm:px-4 sm:py-3',
            solid
              ? 'glass-light shadow-glass'
              : 'border border-white/15 bg-forest-950/25 backdrop-blur-xl',
          )}
        >
          <Link to="/" className="flex min-h-11 min-w-0 shrink-0 items-center pl-1">
            <Logo tone={solid ? 'dark' : 'light'} className="h-9 w-9 sm:h-10 sm:w-10" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300',
                      solid
                        ? isActive
                          ? 'bg-forest-600 text-ivory-50'
                          : 'text-forest-800 hover:bg-forest-100'
                        : isActive
                          ? 'bg-white/18 text-ivory-50'
                          : 'text-ivory-100/85 hover:bg-white/12 hover:text-ivory-50',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a
              href={CONTACT.phoneHref}
              className={cn(
                'link-wipe text-sm font-semibold transition-colors',
                solid ? 'text-forest-700 hover:text-forest-900' : 'text-ivory-100/85 hover:text-ivory-50',
              )}
            >
              {CONTACT.phoneDisplay}
            </a>
            <Magnetic strength={0.22}>
              <Button to="/contact" variant={solid ? 'primary' : 'light'} size="sm" icon>
                Book Appointment
              </Button>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            className={cn(
              'inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors lg:hidden',
              solid
                ? 'bg-forest-600 text-ivory-50 hover:bg-forest-700'
                : 'bg-white/15 text-ivory-50 hover:bg-white/25',
            )}
          >
            {isOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </nav>
      </Container>

      {/* ---------- Mobile panel ---------- */}
      <div
        id="mobile-menu"
        className={cn(
          'fixed inset-0 top-0 -z-10 overflow-y-auto bg-ivory-50 pt-28 pb-10 transition-all duration-500 lg:hidden',
          isOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <Container>
          <ul>
            {NAV_LINKS.map((link, index) => (
              <li
                key={link.to}
                className={cn(
                  'border-b border-sand-200 transition-all duration-500',
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0',
                )}
                style={{ transitionDelay: isOpen ? `${120 + index * 70}ms` : '0ms' }}
              >
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-baseline gap-5 py-5 transition-colors',
                      isActive ? 'text-forest-600' : 'text-forest-950',
                    )
                  }
                >
                  <span aria-hidden="true" className="font-serif text-sm text-champagne-700 italic">
                    0{index + 1}
                  </span>
                  <span className="font-display text-3xl font-semibold tracking-[-0.02em]">{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div
            className={cn('mt-8 transition-all duration-500', isOpen ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0')}
            style={{ transitionDelay: isOpen ? `${120 + NAV_LINKS.length * 70}ms` : '0ms' }}
          >
            <Button to="/contact" variant="primary" size="lg" icon className="w-full">
              Book Appointment
            </Button>
            <ul className="mt-7 space-y-3 text-sm">
              <li>
                <a href={CONTACT.phoneHref} className="flex items-center gap-3 py-3 font-semibold text-forest-800">
                  <Phone aria-hidden="true" className="h-4 w-4 text-champagne-700" /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="flex items-center gap-3 py-3 font-semibold text-forest-800">
                  <Mail aria-hidden="true" className="h-4 w-4 text-champagne-700" /> {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-champagne-700" />
                <span>{CONTACT.addressLines.join(', ')}</span>
              </li>
            </ul>
          </div>
        </Container>
      </div>
    </header>
  );
}
