'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { services } from '@/content/services';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Capabilities() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const showcaseBodyRef = useRef<HTMLParagraphElement>(null);

  // GSAP reveal on mount/scroll with prefers-reduced-motion support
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

  // GSAP cross-fade transition when hover item changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      if (showcaseBodyRef.current) {
        gsap.set(showcaseBodyRef.current, { opacity: 1, y: 0 });
      }
      return;
    }

    if (showcaseBodyRef.current) {
      gsap.fromTo(
        showcaseBodyRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [activeIdx]);

  return (
    <section className="capabilities-editorial" ref={containerRef} aria-label="Our Capabilities">
      
      {/* Left side list */}
      <div className="capabilities-editorial__left gsap-reveal">
        <span className="label">Capabilities</span>
        
        <div className="capabilities-list-box">
          {services.map((item, idx) => (
            <div
              key={item.num}
              className="capability-row"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              tabIndex={0}
              style={{ opacity: activeIdx === idx ? 1 : 0.4 }}
              role="listitem"
            >
              <span className="capability-row__num">{item.num}</span>
              <span className="capability-row__name">{item.name}</span>
              
              {/* Responsive Mobile / Tablet Description */}
              <p className="capability-mobile-desc">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right side showcase (Desktop only) */}
      <div className="capabilities-editorial__right gsap-reveal">
        <div className="capabilities-showcase-box">
          <span className="capabilities-showcase-meta">
            Detail / 0{activeIdx + 1}
          </span>
          <p className="capabilities-showcase-body" ref={showcaseBodyRef}>
            {services[activeIdx].body}
          </p>
        </div>
      </div>

    </section>
  );
}
