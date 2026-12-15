import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { Route, Routes } from 'react-router-dom';

import projectList from './data/projects';
import fruitbat from './data/fruitbat';
import About from './pages/About';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import NotFound from './pages/NotFound';
import Navbar from './components/Navbar';
import Header from './components/Header';
import Footer from './components/Footer';
import { scrollPastHeader } from './utils/scroll';
import { holdLoader, showLoader } from './utils/loader';
import { startScrollReveal } from './utils/scrollReveal';

// The design system docs are only for curious visitors, so they load on demand.
const DesignSystem = lazy(() => import('./design-system/docs'));

// Suspense fallback for lazy pages: keeps the loader overlay up until the
// page's code arrives, and tells screen readers why the page is empty.
function PageLoading() {
  useEffect(() => holdLoader(), []);
  return (
    <p className="sr-only" role="status">
      Loading…
    </p>
  );
}

const SCROLL_TRIGGERS = [
  '.navbar-left .navbar-link',
  '.down-button',
  ".project-link:not([target='_blank'])",
  '.footer-link',
  // Internal links in prose, e.g. between the design system project and its docs.
  ".page-description a[href^='#/']",
].join(', ');

export default function App() {
  const contentRef = useRef(null);

  useEffect(() => showLoader({ duration: 2000 }), []);
  useLayoutEffect(() => startScrollReveal(contentRef.current), []);

  useEffect(() => {
    const onClick = (event) => {
      if (event.target.closest(SCROLL_TRIGGERS)) {
        scrollPastHeader();
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // HashRouter owns the URL hash, so the skip link moves focus itself instead of
  // relying on an in-page #anchor.
  const skipToContent = (event) => {
    event.preventDefault();
    const main = document.getElementById('main-content');
    main?.focus();
    main?.scrollIntoView();
  };

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={skipToContent}>
        Skip to main content
      </a>
      <div className="sky" aria-hidden="true">
        <div className="sky-gradient" />
        <div id="stars" />
        <div id="stars2" />
        <div id="stars3" />
        <div className="logo-bg" aria-hidden="true">
          {/* Decorative: the site name is the navbar's home link, and each page's Title is its h1. */}
          <div className="header-logo">
            <span className="header-logo-sun">
              <span className="header-logo-first">Michelle</span>
            </span>
            <span className="header-logo-moon">
              <span className="header-logo-last">Pine</span>
            </span>
          </div>
        </div>
      </div>
      <Navbar />
      <Header />
      <main id="main-content" tabIndex={-1} className="page-content">
        <div className="content-wrapper" ref={contentRef}>
          <Routes>
            <Route path="/" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/design-system"
              element={
                <Suspense fallback={<PageLoading />}>
                  <DesignSystem />
                </Suspense>
              }
            />
            {[...projectList, fruitbat]
              .filter((project) => !project.redirect)
              .map(({ url, page: Page, caseStudy }) => (
                <Route
                  key={url}
                  path={`/projects/${url}`}
                  element={<Page caseStudy={caseStudy} />}
                />
              ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </main>
    </>
  );
}
