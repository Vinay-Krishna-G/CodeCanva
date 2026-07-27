'use client';

import React from 'react';
import Link from 'next/link';

interface ProjectRef {
  title: string;
  category: string;
  slug: string;
  coverImage?: string;
}

interface CaseStudyNextProjectProps {
  nextProject: ProjectRef;
  prevProject: ProjectRef;
}

export default function CaseStudyNextProject({
  nextProject,
  prevProject,
}: CaseStudyNextProjectProps) {
  return (
    <section className="cs-next">
      <div className="cs-next__inner">
        
        {/* Previous Project Link */}
        <Link href={`/work/${prevProject.slug}`} className="cs-next__card cs-next__card--prev">
          <div className="cs-next__meta">
            <span className="cs-next__label">← Previous Project</span>
            <h3 className="cs-next__title">{prevProject.title}</h3>
            <span className="cs-next__cat">{prevProject.category}</span>
          </div>
        </Link>

        {/* Next Project Link with Preview Cover Image */}
        <Link href={`/work/${nextProject.slug}`} className="cs-next__card cs-next__card--next">
          {nextProject.coverImage && (
            <div className="cs-next__preview-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={nextProject.coverImage} alt={nextProject.title} className="cs-next__preview-img" />
            </div>
          )}
          <div className="cs-next__meta">
            <span className="cs-next__label">Next Project →</span>
            <h3 className="cs-next__title">{nextProject.title}</h3>
            <span className="cs-next__cat">{nextProject.category}</span>
          </div>
        </Link>

      </div>
    </section>
  );
}
