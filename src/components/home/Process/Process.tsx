'use client';

import { useRef, useState, useEffect } from 'react';

interface ProcessStep {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const steps: ProcessStep[] = [
  {
    num: '01',
    title: 'Understand',
    subtitle: 'Strategic Discovery & Architecture',
    description: 'We dig deep into your product vision, target market, business logic, and technical requirements before writing a single line of code.',
    image: '/editorial/proc-understand.png',
  },
  {
    num: '02',
    title: 'Prototype',
    subtitle: 'Interactive Wireframes & Art Direction',
    description: 'Rapid design exploration mapping user flows, layout rhythm, typography, and micro-interactions in high fidelity.',
    image: '/editorial/proc-prototype.png',
  },
  {
    num: '03',
    title: 'Build',
    subtitle: 'Clean Engineering & Component Architecture',
    description: 'Developing high-performance, modular Next.js / TypeScript codebases with zero bloat and sub-second load speeds.',
    image: '/editorial/proc-build.png',
  },
  {
    num: '04',
    title: 'Refine',
    subtitle: 'Performance Tuning & QA',
    description: 'Rigorous cross-browser testing across mobile, tablet, and ultra-wide displays to polish motion, accessibility, and Core Web Vitals.',
    image: '/editorial/proc-refine.png',
  },
  {
    num: '05',
    title: 'Launch',
    subtitle: 'Deployment & Scaling',
    description: 'Seamless zero-downtime production release, SEO optimization, and ongoing architecture scaling as your business grows.',
    image: '/editorial/proc-launch.png',
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalDistance = rect.height;
      const currentScroll = windowHeight - rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalDistance));
      setScrollProgress(progress);

      // Determine active step from scroll progress
      const newIdx = Math.min(
        steps.length - 1,
        Math.floor(progress * steps.length)
      );
      setActiveIdx(newIdx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="process-editorial" id="process" ref={containerRef} aria-label="Our Process">
      <div className="process-editorial__inner">

        {/* Header */}
        <header className="process-editorial__header">
          <span className="label">Process</span>
          <h2 className="process-editorial__heading">How we work.</h2>
        </header>

        {/* Two-Column Layout: Timeline + Sticky Preview */}
        <div className="process-editorial__columns">

          {/* Left Column: Vertical Timeline */}
          <div className="process-editorial__left">
            <div className="process-timeline">

              {/* Animated Vertical Line Fill */}
              <div className="process-timeline__line-track">
                <div
                  className="process-timeline__line-fill"
                  style={{ height: `${scrollProgress * 100}%` }}
                />
              </div>

              {/* Steps */}
              <div className="process-steps">
                {steps.map((step, idx) => {
                  const stepThreshold = (idx + 0.5) / steps.length;
                  const isActive = scrollProgress >= stepThreshold - 0.1;

                  return (
                    <div
                      key={step.num}
                      className={`process-step ${isActive ? 'is-active' : ''}`}
                    >
                      <div className="process-step__node">
                        <span className="process-step__num">{step.num}</span>
                      </div>

                      <div className="process-step__content">
                        <h3 className="process-step__title">{step.title}</h3>
                        <span className="process-step__subtitle">{step.subtitle}</span>
                        <p className="process-step__desc">{step.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Preview Image */}
          <div className="process-editorial__right">
            <div className="process-preview-sticky">
              <div className="process-preview-frame">
                {steps.map((step, idx) => (
                  <div
                    key={step.num}
                    className={`process-preview-slide ${activeIdx === idx ? 'is-visible' : ''}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={step.image}
                      alt={step.title}
                      className="process-preview-img"
                    />
                  </div>
                ))}
              </div>
              <span className="process-preview-label">
                {steps[activeIdx].num} — {steps[activeIdx].title}
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
