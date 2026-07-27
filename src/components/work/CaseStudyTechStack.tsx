'use client';

import React from 'react';

interface TechCategory {
  category: string;
  items: string[];
}

interface CaseStudyTechStackProps {
  technologies: TechCategory[];
}

export default function CaseStudyTechStack({ technologies }: CaseStudyTechStackProps) {
  return (
    <section className="cs-tech">
      <div className="cs-tech__inner">
        <span className="label">Technology</span>

        <div className="cs-tech__list">
          {technologies.map((cat, idx) => (
            <div key={idx} className="cs-tech-block">
              <div className="cs-tech-block__header">
                <h3 className="cs-tech-block__title">{cat.category}</h3>
              </div>
              <div className="cs-tech-block__pills">
                {cat.items.map((item, itemIdx) => (
                  <span key={itemIdx} className="cs-tech-badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
