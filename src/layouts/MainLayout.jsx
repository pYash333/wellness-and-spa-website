import { Outlet } from 'react-router-dom';
import Footer from '../components/layout/Footer.jsx';
import Navbar from '../components/layout/Navbar.jsx';
import Cursor from '../components/motion/Cursor.jsx';
import Preloader from '../components/motion/Preloader.jsx';
import ScrollProgress from '../components/motion/ScrollProgress.jsx';
import BackToTop from '../components/ui/BackToTop.jsx';
import { useSmoothScroll } from '../hooks/useSmoothScroll.js';

/**
 * Shared page shell: opening curtain, momentum scrolling, reading-progress
 * rail, floating navbar, routed page content and footer. `main` grows so the
 * footer stays at the bottom on short pages.
 */
export default function MainLayout() {
  useSmoothScroll();

  return (
    <div className="flex min-h-screen flex-col">
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-forest-900 focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-ivory-50"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
