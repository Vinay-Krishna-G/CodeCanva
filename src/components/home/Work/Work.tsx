'use client';

import { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { projects } from '@/content/projects';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Work() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Group single projects and pair projects
  const asymmetricProject = projects.find(p => p.layout === 'asymmetric');
  const offsetProject = projects.find(p => p.layout === 'offset');
  const cinematicProject = projects.find(p => p.layout === 'cinematic');
  const pairProjects = projects.filter(p => p.layout === 'pair');

  useGSAP(() => {
    // Select all reveal elements
    const reveals = containerRef.current?.querySelectorAll('.gsap-reveal');
    if (!reveals) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: 40,
            scale: 0.98,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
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
        gsap.set(el, { opacity: 1, y: 0, scale: 1 });
      });
    });
  }, { scope: containerRef });

  return (
    <section className="exhibition-wrap" id="work" ref={containerRef} aria-label="Selected Work Exhibition">
      
      {/* Intro Header */}
      <header className="exhibition-intro gsap-reveal">
        <span className="label">Selected Work</span>
        <span className="label">{projects.length} Exhibition Pieces</span>
      </header>

      {/* ────────────────────────────────────────────────────────
         PHASE 1: Maison Elara (Asymmetric Left-heavy Layout)
      ──────────────────────────────────────────────────────── */}
      {asymmetricProject && (
        <div className="exhibit-asymmetric gsap-reveal">
          <Link href={asymmetricProject.href} className="exhibit-item" aria-label={asymmetricProject.title}>
            <div className="exhibit-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asymmetricProject.image} alt={asymmetricProject.title} loading="eager" />
            </div>
            <div className="exhibit-caption-box">
              <div className="exhibit-meta-row">
                <span>01 — {asymmetricProject.category}</span>
                <span>{asymmetricProject.year}</span>
              </div>
              <h2 className="exhibit-title">{asymmetricProject.title}</h2>
              <p className="exhibit-story">{asymmetricProject.story}</p>
              <span className="exhibit-view-cta">View case study →</span>
            </div>
          </Link>
          <div /> {/* Empty column to balance grid */}
        </div>
      )}

      {/* Vertical Rhythm Whitespace Pause */}
      <div className="editorial-spacer editorial-spacer--long" />

      {/* ────────────────────────────────────────────────────────
         PHASE 2: Ember & Oak (Offset Layout - Image Right / Offset Down)
      ──────────────────────────────────────────────────────── */}
      {offsetProject && (
        <div className="exhibit-offset-wrap gsap-reveal">
          <Link href={offsetProject.href} className="exhibit-offset-link" aria-label={offsetProject.title}>
            <div className="exhibit-caption-box">
              <div className="exhibit-meta-row">
                <span>02 — {offsetProject.category}</span>
                <span>{offsetProject.year}</span>
              </div>
              <h2 className="exhibit-title">{offsetProject.title}</h2>
              <p className="exhibit-story">{offsetProject.story}</p>
              <span className="exhibit-view-cta">View case study →</span>
            </div>
            <div className="exhibit-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={offsetProject.image} alt={offsetProject.title} loading="lazy" />
            </div>
          </Link>
        </div>
      )}

      {/* Vertical Rhythm Whitespace Pause */}
      <div className="editorial-spacer editorial-spacer--short" />

      {/* ────────────────────────────────────────────────────────
         PHASE 3: Lumière Jewels (Cinematic Full-Bleed Layout)
      ──────────────────────────────────────────────────────── */}
      {cinematicProject && (
        <div className="exhibit-cinematic gsap-reveal">
          <Link href={cinematicProject.href} className="exhibit-item" aria-label={cinematicProject.title}>
            <div className="exhibit-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cinematicProject.image} alt={cinematicProject.title} loading="lazy" />
            </div>
            <div className="exhibit-caption-box">
              <div className="exhibit-meta-row">
                <span>03 — {cinematicProject.category}</span>
                <span>{cinematicProject.year}</span>
              </div>
              <h2 className="exhibit-title">{cinematicProject.title}</h2>
              <p className="exhibit-story">{cinematicProject.story}</p>
              <span className="exhibit-view-cta">View case study →</span>
            </div>
          </Link>
        </div>
      )}

      {/* Vertical Rhythm Whitespace Pause */}
      <div className="editorial-spacer editorial-spacer--very-long" />

      {/* ────────────────────────────────────────────────────────
         PHASE 4: Pair (Nexus Centre & Form Studio)
      ──────────────────────────────────────────────────────── */}
      {pairProjects.length >= 2 && (
        <div className="exhibit-pair gsap-reveal">
          <Link href={pairProjects[0].href} className="exhibit-item" aria-label={pairProjects[0].title}>
            <div className="exhibit-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pairProjects[0].image} alt={pairProjects[0].title} loading="lazy" />
            </div>
            <div className="exhibit-caption-box">
              <div className="exhibit-meta-row">
                <span>04 — {pairProjects[0].category}</span>
                <span>{pairProjects[0].year}</span>
              </div>
              <h2 className="exhibit-title">{pairProjects[0].title}</h2>
              <p className="exhibit-story">{pairProjects[0].story}</p>
              <span className="exhibit-view-cta">View case study →</span>
            </div>
          </Link>

          <Link href={pairProjects[1].href} className="exhibit-item" aria-label={pairProjects[1].title}>
            <div className="exhibit-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pairProjects[1].image} alt={pairProjects[1].title} loading="lazy" />
            </div>
            <div className="exhibit-caption-box">
              <div className="exhibit-meta-row">
                <span>05 — {pairProjects[1].category}</span>
                <span>{pairProjects[1].year}</span>
              </div>
              <h2 className="exhibit-title">{pairProjects[1].title}</h2>
              <p className="exhibit-story">{pairProjects[1].story}</p>
              <span className="exhibit-view-cta">View case study →</span>
            </div>
          </Link>
        </div>
      )}

    </section>
  );
}
