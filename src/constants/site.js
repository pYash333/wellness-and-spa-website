/**
 * Central site-wide configuration for the Verda brand.
 * Navbar, Footer and page metadata all read from here.
 */
export const SITE_NAME = 'Verda';
/** Production base URL used for canonical URLs, Open Graph and the sitemap. */
export const SITE_URL = 'https://wellness-and-spa-website.vercel.app';
export const SITE_FULL_NAME = 'Verda Spa & Wellness Sanctuary';
export const SITE_TAGLINE = 'Spa & Wellness Sanctuary';
export const SITE_DESCRIPTION =
  'Verda is a modern organic-luxury spa and wellness sanctuary offering restorative massage, aromatherapy, hot stone rituals and botanical facial care in a calm, light-filled retreat.';

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Contact Us', to: '/contact' },
];

/* Fictional demo contact details, replace before a real launch. */
export const CONTACT = {
  phoneDisplay: '+1 (555) 010-2030',
  phoneHref: 'tel:+15550102030',
  email: 'hello@verda-wellness.com',
  emailHref: 'mailto:hello@verda-wellness.com',
  addressLines: ['128 Willow Lane', 'Garden District, Willow Creek'],
  addressNote: 'Demo address for illustration',
};

export const OPENING_HOURS = [
  { days: 'Monday to Friday', hours: '9:00 AM to 8:00 PM' },
  { days: 'Saturday', hours: '10:00 AM to 6:00 PM' },
  { days: 'Sunday', hours: '11:00 AM to 5:00 PM' },
];

export const FOOTER_EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Meet the Team', to: '/team' },
  { label: 'Contact & Visit', to: '/contact' },
];

export const DEMO_NOTICE =
  'Verda is a concept demo brand. People, stories, testimonials and figures shown are illustrative.';
