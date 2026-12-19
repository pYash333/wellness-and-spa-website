import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';

// Secondary pages are code-split so the homepage ships a smaller first bundle.
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'));
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'));
const TeamPage = lazy(() => import('./pages/TeamPage.jsx'));
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'));
import Button from './components/ui/Button.jsx';
import Container from './components/common/Container.jsx';
import { usePageMeta } from './hooks/usePageMeta.js';

/** Resets scroll to the top on every route change. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/** Friendly 404 for unknown routes. */
function NotFoundPage() {
  usePageMeta(
    'Page not found | Verda Spa & Wellness Sanctuary',
    'This page could not be found. Return to the Verda sanctuary homepage or contact us for help.',
  );
  return (
    <section className="texture-dots bg-ivory-50">
      <Container className="py-24 text-center sm:py-32">
        <p className="font-serif text-7xl text-champagne-500 italic sm:text-8xl">404</p>
        <h1 className="mx-auto mt-6 max-w-xl font-display text-4xl leading-tight font-semibold tracking-[-0.025em] text-balance text-forest-950 sm:text-5xl">
          This path leads nowhere quiet
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed">
          The page you are looking for has wandered off. Let us walk you back to somewhere calm.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" variant="champagne" size="lg" icon>Back to home</Button>
          <Button to="/contact" variant="outline" size="lg">
            Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}

/**
 * Application shell with client-side routing for the five Verda pages,
 * rendered inside the shared MainLayout (header + footer).
 */
function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" aria-busy="true">
      <span className="sr-only">Loading page…</span>
      <span
        aria-hidden="true"
        className="h-10 w-10 rounded-full border-2 border-sage-300 border-t-forest-700 motion-safe:animate-spin"
      />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
