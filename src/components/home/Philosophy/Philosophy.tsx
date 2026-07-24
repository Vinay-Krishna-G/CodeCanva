'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { philosophyContent } from '@/content/philosophy';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Philosophy() {
  const { label, headline, subHeadline, description } = philosophyContent;
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reveals = containerRef.current?.querySelectorAll('.gsap-reveal');
    if (!reveals) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      reveals.forEach((el) => {
        gsap.set(el, { opacity: 1, y: 0 });
      });
    });
  }, { scope: containerRef });

  return (
    <section className="philosophy-editorial" ref={containerRef} aria-label="Philosophy">
      {/* Left Column Label */}
      <div className="gsap-reveal">
        <span className="label">{label}</span>
      </div>

      {/* Right Column Statement and Rationale */}
      <div className="gsap-reveal">
        <blockquote className="philosophy-editorial__quote">
          {headline.split('\n').map((line, i) => (
            <span key={i} style={{ display: 'block' }}>{line}</span>
          ))}
          <span className="philosophy-editorial__sub">
            {subHeadline.split('\n').map((line, i) => (
              <span key={i} style={{ display: 'block' }}>{line}</span>
            ))}
          </span>
        </blockquote>
        <p className="philosophy-editorial__desc">{description}</p>
      </div>
    </section>
  );
}
