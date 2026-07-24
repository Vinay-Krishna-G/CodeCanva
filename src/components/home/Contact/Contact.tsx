'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Contact() {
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
    <section className="contact-editorial" ref={containerRef} aria-label="Contact">
      
      {/* Upper text statement */}
      <div className="contact-editorial__top gsap-reveal">
        <h2 className="contact-headline">
          Let&apos;s build<br />
          something<br />
          people<br />
          remember.
        </h2>
      </div>

      {/* Spacing & Contact methods */}
      <div className="contact-editorial__channels gsap-reveal">
        <a href="mailto:hello@codecanva.com" className="contact-channel-row">
          <span className="contact-channel-label">Email</span>
          <span className="contact-channel-value">hello@codecanva.com</span>
          <span className="contact-channel-arrow" aria-hidden="true">→</span>
        </a>

        <a 
          href="https://wa.me/91XXXXXXXXXX" 
          target="_blank" 
          rel="noreferrer" 
          className="contact-channel-row"
        >
          <span className="contact-channel-label">WhatsApp</span>
          <span className="contact-channel-value">Send a message</span>
          <span className="contact-channel-arrow" aria-hidden="true">→</span>
        </a>

        <a href="#" className="contact-channel-row" aria-label="Book a call (coming soon)">
          <span className="contact-channel-label">Book a call</span>
          <span className="contact-channel-value">Schedule 30-min session</span>
          <span className="contact-channel-arrow" aria-hidden="true">→</span>
        </a>
      </div>

    </section>
  );
}
