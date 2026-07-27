'use client';

import React from 'react';

interface CaseStudyProblemProps {
  headline: string;
  description: string[];
}

export default function CaseStudyProblem({ headline, description }: CaseStudyProblemProps) {
  return (
    <section className="cs-problem">
      <div className="cs-problem__inner">
        <span className="label">Challenge</span>
        <h2 className="cs-problem__headline">{headline}</h2>
        <div className="cs-problem__body">
          {description.map((paragraph, idx) => (
            <p key={idx} className="cs-problem__p">{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
