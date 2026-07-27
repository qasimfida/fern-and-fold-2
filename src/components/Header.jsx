import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/lookbook', label: 'Lookbook' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Header({ cartCount, onCartClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // close the mobile menu automatically if the viewport grows back to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 780) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-linen border-b border-line">
      <div className="relative max-w-[1200px] mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3.5 no-underline text-inherit shrink-0" onClick={() => setMenuOpen(false)}>
          <span className="w-10 h-10 rounded-full bg-ink text-linen font-display font-semibold flex items-center justify-center text-[15px] tracking-wide">
            FF
          </span>
          <div>
            <h1 className="font-display text-[22px] font-medium m-0 tracking-wide">Fern &amp; Fold</h1>
            <p className="text-xs text-ink-soft m-0 mt-0.5 tracking-wide">Considered clothing, made to last</p>
          </div>
        </Link>

        <nav
          className={`
            flex items-center gap-7 flex-1 justify-center
            max-md:absolute max-md:top-full max-md:left-0 max-md:right-0 max-md:flex-col max-md:items-start max-md:gap-0
            max-md:bg-linen max-md:border-b max-md:border-line max-md:overflow-hidden max-md:transition-[max-height] max-md:duration-300
            ${menuOpen ? 'max-md:max-h-80' : 'max-md:max-h-0'}
          `}
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `text-[13px] tracking-wide no-underline whitespace-nowrap py-1.5 border-b transition-colors
                 max-md:w-full max-md:px-8 max-md:py-3.5 max-md:border-b max-md:border-line max-md:border-l-2
                 ${
                   isActive
                     ? 'text-ink border-clay max-md:border-l-clay'
                     : 'text-ink-soft border-transparent hover:text-ink max-md:border-l-transparent'
                 }`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            className="relative bg-transparent border border-line rounded-full w-11 h-11 flex items-center justify-center text-ink transition-colors hover:border-ink"
            onClick={onCartClick}
            aria-label="Open cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L21 8H6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="21" r="1.4" fill="currentColor" />
              <circle cx="18" cy="21" r="1.4" fill="currentColor" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-clay text-bone text-[11px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="hidden max-md:flex flex-col justify-center gap-[5px] w-10 h-10 bg-transparent border border-line rounded-full p-0"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-4 h-0.5 bg-ink mx-auto transition-transform duration-200 ${
                menuOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span className={`block w-4 h-0.5 bg-ink mx-auto transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span
              className={`block w-4 h-0.5 bg-ink mx-auto transition-transform duration-200 ${
                menuOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
