'use client';

import React from 'react';
import Link from 'next/link';

interface CaseStudyHeroProps {
  number: string;
  title: string;
  category: string;
  tagline: string;
  role: string;
  duration: string;
  industry: string;
  coverImage: string;
}

export default function CaseStudyHero({
  number,
  title,
  category,
  tagline,
  role,
  duration,
  industry,
  coverImage,
}: CaseStudyHeroProps) {
  return (
    <section className="cs-hero">
      <div className="cs-hero__inner">
        
        {/* Navigation Header */}
        <div className="cs-hero__nav">
          <Link href="/work" className="cs-hero__back">
            <span>← All Work</span>
          </Link>
          <span className="cs-hero__num">{number} / 05</span>
        </div>

        {/* Story Intro */}
        <div className="cs-hero__header-grp">
          <span className="label">{category}</span>
          <h1 className="cs-hero__title">{title}</h1>
          <p className="cs-hero__tagline">{tagline}</p>

          {/* Quick Meta Attributes Bar */}
          <div className="cs-hero__quick-meta">
            <div className="cs-hero__meta-col">
              <span className="cs-hero__meta-k">Role</span>
              <span className="cs-hero__meta-v">{role}</span>
            </div>
            <div className="cs-hero__meta-col">
              <span className="cs-hero__meta-k">Duration</span>
              <span className="cs-hero__meta-v">{duration}</span>
            </div>
            <div className="cs-hero__meta-col">
              <span className="cs-hero__meta-k">Industry</span>
              <span className="cs-hero__meta-v">{industry}</span>
            </div>
          </div>
        </div>

        {/* Scroll Prompt */}
        <div className="cs-hero__scroll-prompt">
          <span>Scroll to explore</span>
          <span className="cs-hero__arrow">↓</span>
        </div>

        {/* Full-Width Showcase Hero Image */}
        <div className="cs-hero__full-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coverImage} alt={title} className="cs-hero__full-img" />
        </div>

      </div>
    </section>
  );
}
