'use client';

import { heroContent } from '@/content/home';

export default function Hero() {
  const { role, established, headlineLines, description, ctaText } = heroContent;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-editorial" aria-label="Introduction">
      {/* Top Meta Bar */}
      <div className="hero-editorial__top" aria-hidden="true">
        <span className="label">{role}</span>
        <span className="label">{established}</span>
      </div>

      {/* Main Headline Stack */}
      <div className="hero-editorial__body">
        <h1 className="editorial-headline">
          {headlineLines.map((line, idx) => {
            // Emphasize "properly." within the string
            if (line.toLowerCase().includes('properly.')) {
              const parts = line.split('properly.');
              return (
                <span key={idx}>
                  {parts[0]}<em>properly.</em>{parts[1]}
                </span>
              );
            }
            return <span key={idx}>{line}</span>;
          })}
        </h1>
      </div>

      {/* Bottom descriptor and scroll anchor */}
      <div className="hero-editorial__foot">
        <p className="hero-editorial__desc">{description}</p>
        <a href="#work" className="hero-editorial__scroll" onClick={handleScroll}>
          {ctaText}
          <span className="hero-editorial__arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
