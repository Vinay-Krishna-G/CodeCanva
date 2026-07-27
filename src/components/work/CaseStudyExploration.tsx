'use client';

import React from 'react';

interface PhaseStep {
  phase: string;
  title: string;
  desc: string;
}

interface CaseStudyExplorationProps {
  headline: string;
  steps: PhaseStep[];
}

export default function CaseStudyExploration({ headline, steps }: CaseStudyExplorationProps) {
  return (
    <section className="cs-exploration">
      <div className="cs-exploration__inner">
        <span className="label">Approach</span>
        <h2 className="cs-exploration__headline">{headline}</h2>

        {/* Chronological Visual Process List (Editorial, no grey boxes) */}
        <div className="cs-exploration__timeline">
          {steps.map((step, idx) => (
            <div key={idx} className="cs-exploration-row">
              <div className="cs-exploration-row__num-col">
                <span className="cs-exploration-row__num">0{idx + 1}</span>
                <span className="cs-exploration-row__phase">{step.phase}</span>
              </div>
              <div className="cs-exploration-row__content">
                <h3 className="cs-exploration-row__title">{step.title}</h3>
                <p className="cs-exploration-row__desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
