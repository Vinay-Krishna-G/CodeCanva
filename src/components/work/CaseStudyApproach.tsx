'use client';

import React from 'react';

interface Pillar {
  title: string;
  desc: string;
}

interface CaseStudyApproachProps {
  headline: string;
  description: string[];
  pillars: Pillar[];
}

export default function CaseStudyApproach({ headline, description, pillars }: CaseStudyApproachProps) {
  return (
    <section className="cs-approach">
      <div className="cs-approach__inner">
        
        <span className="label">The Approach</span>
        <h2 className="cs-approach__headline">{headline}</h2>

        <div className="cs-approach__body">
          {description.map((p, idx) => (
            <p key={idx} className="cs-approach__p">{p}</p>
          ))}
        </div>

        {/* Strategic Pillars */}
        <div className="cs-approach__pillars">
          {pillars.map((item, idx) => (
            <div key={idx} className="cs-pillar-card">
              <span className="cs-pillar-card__num">0{idx + 1}</span>
              <h3 className="cs-pillar-card__title">{item.title}</h3>
              <p className="cs-pillar-card__desc">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
