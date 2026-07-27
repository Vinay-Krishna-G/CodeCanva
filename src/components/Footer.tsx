'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link href="/" className="site-footer__logo">
          NavYug
        </Link>

        <nav className="site-footer__nav">
          <Link href="/">Home</Link>
          <Link href="/work">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <div className="site-footer__actions">
          <span className="site-footer__meta">© {year} NavYug. All rights reserved.</span>
          <button onClick={scrollToTop} className="site-footer__top-btn">
            <span>Back to Top</span>
            <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
