'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/work',     label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about',    label: 'About' },
  { href: '/contact',  label: 'Contact' },
];

export default function Nav() {
  const pathname  = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const [theme,    setTheme]    = useState<'light' | 'dark'>('light');

  /* Initialize theme */
  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (systemDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initial);
    
    Promise.resolve().then(() => {
      setTheme(initial);
    });
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  /* Scrolled border */
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  /* Lock body scroll when overlay is open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="wrap nav__inner">

          <Link href="/" className="nav__logo" aria-label="CodeCanva — Home">
            <svg className="nav__logo-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 33.5 14 A 15 15 0 1 0 33.5 34" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M 27 24 H 37" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="nav__logo-wordmark">CodeCanva</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation">
            <ul className="nav__links">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    data-active={pathname.startsWith(href) ? 'true' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={toggleTheme}
                  role="switch"
                  aria-checked={theme === 'dark'}
                  className="nav__theme-toggle"
                  aria-label="Dark mode"
                >
                  ◐
                </button>
              </li>
            </ul>
          </nav>

          {/* Mobile trigger */}
          <button
            className="nav__burger"
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span /><span /><span />
          </button>

        </div>
      </header>

      {/* Mobile overlay */}
      <nav
        id="mobile-nav"
        className="nav__overlay"
        data-open={open ? 'true' : 'false'}
        aria-hidden={!open}
        aria-label="Mobile navigation"
      >
        {LINKS.map(({ href, label }) => (
          <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        
        <button
          onClick={() => { toggleTheme(); setOpen(false); }}
          role="switch"
          aria-checked={theme === 'dark'}
          className="nav__overlay-theme-toggle"
          aria-label="Dark mode"
        >
          {theme === 'light' ? 'Dark Mode ◐' : 'Light Mode ◐'}
        </button>
      </nav>
    </>
  );
}
