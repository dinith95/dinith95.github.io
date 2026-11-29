import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Xmark } from 'iconoir-react';
import './Header.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Journey', to: '/journey' },
  { label: 'Skills', to: '/skills' },
];

// Home-page sections that get a nav link, keyed by element id.
const SECTION_IDS = ['journey', 'skills'] as const;
type SectionId = (typeof SECTION_IDS)[number];
const NO_SECTIONS_IN_VIEW: Record<SectionId, boolean> = { journey: false, skills: false };

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [inView, setInView] = useState<Record<SectionId, boolean>>(NO_SECTIONS_IN_VIEW);
  const { pathname } = useLocation();
  const closeMenu = () => setIsMenuOpen(false);

  // On the home page Journey and Skills are sections below the hero: mark their links active
  // while the section crosses the middle of the viewport. Each target is tracked by id, since
  // one observer callback can deliver entries for several sections.
  useEffect(() => {
    const sections =
      pathname === '/'
        ? SECTION_IDS.map((id) => document.getElementById(id)).filter(
            (el): el is HTMLElement => el !== null
          )
        : [];
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      setInView(NO_SECTIONS_IN_VIEW);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) =>
        setInView((current) => {
          const next = { ...current };
          entries.forEach((entry) => {
            next[entry.target.id as SectionId] = entry.isIntersecting;
          });
          return next;
        }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Adjacent sections can both sit in the middle band while scrolling across their shared
  // edge, so pick a single winner (first in page order) to avoid two active links.
  const activeSection = SECTION_IDS.find((id) => inView[id]);

  const isLinkActive = (to: string) => {
    if (to === '/journey' || to === '/skills') {
      const id = to.slice(1) as SectionId;
      return pathname === to || (pathname === '/' && activeSection === id);
    }
    return pathname === to && !(to === '/' && activeSection !== undefined);
  };

  return (
    <header className="Header">
      <nav className="Header-nav" aria-label="Primary">
        <Link to="/" className="Header-brand" onClick={closeMenu}>
          Dinith Jayabodhi
        </Link>

        <span className="Header-separator" aria-hidden="true">
          |
        </span>

        <button
          type="button"
          className="Header-toggle"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <Xmark aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <ul className={`Header-links ${isMenuOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((link, index) => (
            <li key={link.label}>
              <Link
                to={link.to}
                className={isLinkActive(link.to) ? 'active' : undefined}
                aria-current={isLinkActive(link.to) ? 'page' : undefined}
                onClick={closeMenu}
              >
                <span className="Header-link-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {isMenuOpen && <div className="Header-scrim" aria-hidden="true" onClick={closeMenu} />}
    </header>
  );
}

export default Header;
