'use client';

import { heroContent } from '@/content/home';
import TypographyLayer from '@/motion/layers/TypographyLayer';
import ParticleLayer from '@/motion/layers/ParticleLayer';

export default function Hero() {
  const { headlineLines, description, ctaText } = heroContent;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-editorial" style={{ position: 'relative' }} aria-label="Introduction">
      {/* Background Particles scoped strictly to the Hero */}
      <div 
        style={{ 
          position: 'absolute', 
          inset: 0, 
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden'
        }}
      >
        <ParticleLayer />
      </div>

      {/* Top Meta Bar spacer */}
      <div className="hero-editorial__top" style={{ position: 'relative', zIndex: 1, minHeight: '1.5rem' }} aria-hidden="true" />

      {/* Main Headline Stack */}
      <div className="hero-editorial__body" style={{ position: 'relative', zIndex: 1 }}>
        <TypographyLayer>
          <h1 className="editorial-headline">
            {headlineLines.map((line, idx) => (
              <span key={idx}>{line}</span>
            ))}
          </h1>
        </TypographyLayer>
      </div>

      {/* Bottom descriptor and scroll anchor */}
      <div className="hero-editorial__foot" style={{ position: 'relative', zIndex: 1 }}>
        <p className="hero-editorial__desc">{description}</p>
        <a href="#work" className="hero-editorial__scroll" onClick={handleScroll}>
          {ctaText}
          <span className="hero-editorial__arrow" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
