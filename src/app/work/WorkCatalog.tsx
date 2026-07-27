'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CaseStudyData } from '@/content/projects/types';

interface WorkCatalogProps {
  projects: CaseStudyData[];
}

export default function WorkCatalog({ projects }: WorkCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: 'All Solutions' },
    { id: 'ai', label: 'AI & FinTech' },
    { id: 'commerce', label: 'E-Commerce' },
    { id: 'retail', label: 'Retail & Spatial' },
    { id: 'architecture', label: 'Architecture' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.filterCategory === activeFilter);

  return (
    <div className="solution-catalog">
      
      {/* Interactive Solution Filter Bar */}
      <div className="solution-catalog__filter-bar">
        <span className="solution-catalog__filter-label">Filter Solutions:</span>
        <div className="solution-catalog__pills">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`solution-catalog__pill ${activeFilter === f.id ? 'is-active' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog Cards Grid */}
      <div className="solution-catalog__grid">
        {filteredProjects.map((study) => (
          <Link key={study.slug} href={`/work/${study.slug}`} className="catalog-card">
            
            {/* Pure Showcase Image Container (No fake browser bar) */}
            <div className="catalog-card__frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={study.hero.coverImage}
                alt={study.hero.title}
                className="catalog-card__img"
              />
            </div>

            {/* Solution Metadata Body (Outside & Below Image) */}
            <div className="catalog-card__body">
              
              {/* Title & Trust Badge Row */}
              <div className="catalog-card__top">
                <div className="catalog-card__title-grp">
                  <span className="catalog-card__icon" role="img" aria-label={study.hero.category}>
                    {study.icon}
                  </span>
                  <h2 className="catalog-card__title">{study.hero.title}</h2>
                </div>
                <span className={`catalog-card__badge ${study.projectType === 'Client Flagship' ? 'catalog-card__badge--client' : 'catalog-card__badge--concept'}`}>
                  {study.projectType === 'Client Flagship' ? '✓ Client Project' : '◈ Concept Project'}
                </span>
              </div>

              {/* Subtitle Category */}
              <span className="catalog-card__category">{study.hero.category}</span>

              {/* Business Problem & Solution */}
              <p className="catalog-card__problem">{study.businessProblem}</p>

              {/* Key Solution Metadata */}
              <div className="catalog-card__meta-grid">
                <div className="catalog-card__meta-col">
                  <span className="catalog-card__meta-k">Industry</span>
                  <span className="catalog-card__meta-v">{study.industry}</span>
                </div>
                <div className="catalog-card__meta-col">
                  <span className="catalog-card__meta-k">Duration</span>
                  <span className="catalog-card__meta-v">{study.overview.duration}</span>
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="catalog-card__pills">
                {study.techStack.map((tech) => (
                  <span key={tech} className="catalog-card__pill">{tech}</span>
                ))}
              </div>

              {/* Action Link */}
              <div className="catalog-card__action">
                <span className="catalog-card__cta">
                  <span>View Case Study</span>
                  <span className="catalog-card__arrow">→</span>
                </span>
              </div>

            </div>

          </Link>
        ))}
      </div>

      {/* Natural Bottom CTA */}
      <div className="solution-catalog__bottom-cta">
        <span className="label">Didn&apos;t find what you&apos;re looking for?</span>
        <h2 className="solution-catalog__bottom-title">
          Let&apos;s build <br />
          something new.
        </h2>
        <Link href="mailto:hello@navyug.studio" className="solution-catalog__btn">
          <span>Start a Project</span>
          <span className="solution-catalog__btn-arrow">→</span>
        </Link>
      </div>

    </div>
  );
}
