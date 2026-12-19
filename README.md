# Verda, Spa & Wellness Sanctuary

A premium, multi-page spa & wellness website with a completely original brand identity
(**Verda**), built with Vite + React + Tailwind CSS v4 + React Router + Lucide icons.

> **Concept demo:** Verda is a fictional brand created for this project. Team members,
> testimonials, figures, address and phone number are illustrative demo content and are
> labelled as such in the UI. The contact form validates in the browser only, no backend
> or email integration is configured, so nothing is transmitted.

## Design direction, Modern Organic Luxury

| Token | Value | Used for |
| --- | --- | --- |
| `forest` | warm olive, `#585e48` (brand) → `#1b1e16` | headings, dark sections, footer, primary buttons |
| `ivory` / `sand` | cream `#fffef6`, beige `#e3ddc9` | page backgrounds, soft surfaces |
| `sage` | mist sage `#eff2e7` → `#6f7b58` | tinted section fills, chips, arch backdrops |
| `champagne` | soft gold `#cbab6b`, deep `#795e34` | eyebrows, numerals, accent CTA |
| `clay` | muted terracotta `#b07d5f` | sparing warm accents |

Shared geometry: `--radius-card` (20px) on every card, `--radius-panel` (32px) on large
panels, full pills on buttons and chips, and an `.arch` / `.arch-soft` mask for portrait
imagery.

- **Display:** Bricolage Grotesque (variable 400-800), set tight (`-0.02em` to `-0.035em`)
  for headings and numerals
- **Sans:** Manrope (400-800) for body copy
- **Accent serif:** Fraunces italic, reserved for pull quotes and index numerals
- All three are bundled locally in `src/assets/fonts/`, no CDN fonts anywhere
- **Logo:** original “sanctuary arches with a sprout” mark (`src/components/ui/Logo.jsx`),
  with a matching `public/favicon.svg`
- All Tailwind v4 tokens live in `@theme` in `src/styles/index.css`

## Pages & routing

React Router (see `src/App.jsx`), rendered inside the shared `MainLayout` shell:

| Route | Page | Highlights |
| --- | --- | --- |
| `/` | Home | full-bleed hero with glass trust plate, treatment ticker, arch photo collage, animated stat band, featured rituals, why-choose list, philosophy banner with rotating seal, team preview, testimonial carousel, FAQ |
| `/about` | About | founder statement, photo collage, chapter timeline, philosophy/mission panels, values, journey steps, illustrative figures |
| `/services` | Services | featured Hot Stone ritual, six detailed treatment cards with expandable “Read more”, benefits, booking steps |
| `/team` | Team | editorial expert rows with transparent-cutout portraits, expertise chips, personalised-care steps, join-us panel |
| `/contact` | Contact | contact-info cards, validated form (honest demo feedback), opening hours, stylised map, FAQ accordion |
| `*` | 404 | friendly “nowhere quiet” page |

Each page sets its own document title/meta description (`usePageMeta` hook) and has a
distinct composition while sharing the header, footer and CTA band.

## Folder structure

```text
project-root/
├── public/
│   ├── favicon.svg            # Verda arch-and-sprout favicon
│   └── robots.txt
├── exported-content/          # downloaded reference imagery, GIT-IGNORED, local only
├── src/
│   ├── assets/
│   │   ├── fonts/             # Bricolage Grotesque + Manrope + Fraunces woff2 (bundled)
│   │   ├── images/            # selected local spa photographs (imported via constants/images.js)
│   │   └── icons/             # reserved for bundled icon assets
│   ├── components/
│   │   ├── common/            # Container, SectionHeading, SplitHeading, PageHero, CTASection, Reveal, FaqAccordion
│   │   ├── motion/            # Counter, Parallax, Marquee, Magnetic, CircularText, Cursor, Preloader, ScrollProgress
│   │   ├── cards/             # ServiceCard, TeamCard
│   │   ├── forms/             # ContactForm (validation + demo feedback)
│   │   ├── layout/            # Navbar, Footer
│   │   └── ui/                # Button (Link/anchor/button), Logo, SocialIcons, BackToTop
│   ├── constants/             # site.js, images.js, services.js, team.js, content.js (testimonials/FAQs)
│   ├── lib/motion.js          # GSAP + ScrollTrigger/SplitText registration, reduced-motion check
│   ├── hooks/                 # useDisclosure, usePageMeta, useScrolled, useSmoothScroll (Lenis)
│   ├── layouts/               # MainLayout (Navbar + <Outlet/> + Footer)
│   ├── pages/                 # HomePage, AboutPage, ServicesPage, TeamPage, ContactPage
│   ├── services/              # api.js fetch client (VITE_API_BASE_URL)
│   ├── styles/index.css       # Tailwind v4 theme tokens, local @font-face, glass/arch/grain/marquee utilities
│   ├── utils/cn.js
│   ├── App.jsx                # Routes + ScrollToTop + 404
│   └── main.jsx               # BrowserRouter + root render
├── index.html                 # Verda title/meta/OG tags
├── package.json
└── vite.config.js
```

## Assets

- **Photography:** spa images downloaded from the reference demos are stored once in
  `exported-content/` (git-ignored). The images actually used by the site were copied into
  `src/assets/images/` and are imported through `src/constants/images.js`, so Vite bundles
  and hashes them. Below-the-fold images use `loading="lazy"`; heroes use `fetchPriority`.
- **Icons:** Lucide React throughout, plus small custom social glyphs in
  `components/ui/SocialIcons.jsx` (current Lucide releases dropped brand icons).
- **Fonts:** Bricolage Grotesque (variable), Manrope and Fraunces `.woff2` in
  `src/assets/fonts/`, declared with local `@font-face` in `src/styles/index.css`
  (`font-display: swap`).

## Motion system

Built on **GSAP** (ScrollTrigger + SplitText) and **Lenis** momentum scrolling, wired
together in `src/lib/motion.js` and `src/hooks/useSmoothScroll.js` (Lenis is driven from
GSAP's ticker so ScrollTrigger stays frame-accurate).

| Piece | What it does |
| --- | --- |
| `SplitHeading` | headings rise line-by-line (or word-by-word) from behind a mask; waits on `document.fonts.ready` and re-splits on resize |
| `Reveal` | one-shot scroll reveal with direction and child stagger |
| `Counter` | statistics count up on first view; the real number is in the DOM up front |
| `Parallax` | depth drift on stacked imagery, off below 768px |
| `Magnetic` | primary CTAs lean toward the pointer and spring back |
| `Marquee` | seamless treatment ticker, pauses on hover |
| `CircularText` | rotating seal around the philosophy play disc |
| `Cursor` | trailing ring accent over the native cursor (fine pointers only) |
| `Preloader` / `ScrollProgress` / `BackToTop` | opening curtain, reading rail, return control |

**Every one of these is skipped under `prefers-reduced-motion`**, which leaves the resting
layout: no smooth scroll, no split headings, no cursor ring, no preloader, final figures
shown immediately.

## Interactions & accessibility

- Floating glass header that condenses into a solid bar on scroll, with an animated
  numbered full-screen mobile panel (closes on navigation / Escape, locks page scroll)
- Skip-to-content link, card hover lifts, button shimmer and icon-badge rotation
- Testimonial carousel with prev/next + dots (`aria-live`), FAQ accordion
  (`aria-expanded`/`aria-controls`), expandable service details, validated contact form
  with inline errors, `aria-invalid`/`aria-describedby` and an honest demo success panel
- Semantic landmarks, breadcrumb on inner pages, descriptive alt text, visible focus rings
- Verified with Lighthouse: **Accessibility 100 · Best Practices 100 · SEO 100** (homepage)

## Quality checks performed

- `npm run lint`, clean
- `npm run build`, succeeds; output is split into three cached chunks
  (app ~34 kB, motion ~54 kB, React ~81 kB gzipped) plus ~13 kB gzipped CSS
- Browser audit of all five routes at 420 px and 1512 px: navigation, mobile panel,
  carousel, accordion, expandable cards and form validation all working, no horizontal
  overflow, no broken images

> Lighthouse has **not** been re-run since the motion system was added. Re-measure
> performance and accessibility before treating the earlier 100s as current.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # → dist/ (production)
npm run preview  # serve the production build locally
```

Copy `.env.example` to `.env` only if you wire `src/services/api.js` to a real backend.
