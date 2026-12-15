import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.scss';
import { isPastHeader } from '../../utils/scroll';
import { Tooltip } from '../../design-system';
import { useTheme } from '../../theme';

import { RESUME_URL } from '../../data/links';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // Narrow screens only: the page links collapse behind a menu button.
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const menuId = useId();
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(isPastHeader());
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close after navigating.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Escape closes and returns focus to the button; so does a click elsewhere.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (e) => {
      if (!navRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  const projectsActive = pathname === '/' || pathname.startsWith('/projects');
  const linkClass = ({ isActive }) => `navbar-link${isActive ? ' active' : ''}`;

  return (
    <nav ref={navRef} aria-label="Main" className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
      <div className="navbar-left">
        <div className="navbar-logo">
          <Link to="/">
            <span className="sr-only">Michelle Pine – home</span>
            <span className="navbar-logo-mark" aria-hidden="true">
              <span className="navbar-logo-m">M</span>
              <span className="navbar-logo-p">P</span>
            </span>
          </Link>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          className="navbar-menu-button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i className={`fa fa-${menuOpen ? 'times' : 'bars'}`} aria-hidden="true"></i>
          menu
        </button>
        <ul id={menuId} className="navbar-links">
          <li>
            <NavLink
              className={`navbar-link${projectsActive ? ' active' : ''}`}
              to="/"
              end
            >
              projects
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to="/about">
              about
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to="/contact">
              contact
            </NavLink>
          </li>
          <li>
            <NavLink className={linkClass} to="/design-system">
              design system
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-right">
        <ul className="navbar-social-media">
          <li>
            <Tooltip label={`${nextTheme} mode`}>
              <button type="button" className="navbar-link theme-toggle" onClick={toggleTheme}>
                <i className={`fa fa-${nextTheme === 'light' ? 'sun-o' : 'moon-o'}`} aria-hidden="true"></i>
                <span className="sr-only">Switch to {nextTheme} mode</span>
              </button>
            </Tooltip>
          </li>
          <li>
            <Tooltip label="Resume">
              <a
                className="navbar-link resume"
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa fa-file-text-o" aria-hidden="true"></i>
                <span className="sr-only">Resume (PDF)</span>
              </a>
            </Tooltip>
          </li>
          <li>
            <Tooltip label="GitHub">
              <a className="navbar-link github" href="https://github.com/michelle-pine">
                <i className="fa fa-github" aria-hidden="true"></i>
                <span className="sr-only">GitHub</span>
              </a>
            </Tooltip>
          </li>
          <li>
            <Tooltip label="LinkedIn">
              <a
                className="navbar-link linkedin"
                href="https://www.linkedin.com/in/michelle-pine"
              >
                <i className="fa fa-linkedin" aria-hidden="true"></i>
                <span className="sr-only">LinkedIn</span>
              </a>
            </Tooltip>
          </li>
        </ul>
      </div>
    </nav>
  );
}
