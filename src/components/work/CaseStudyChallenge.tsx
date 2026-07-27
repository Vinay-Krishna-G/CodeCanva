'use client';

import React from 'react';

interface CaseStudyChallengeProps {
  headline: string;
  description: string[];
}

export default function CaseStudyChallenge({ headline, description }: CaseStudyChallengeProps) {
  return (
    <section className="cs-challenge">
      <div className="cs-challenge__inner">
        <span className="label">The Challenge</span>
        <h2 className="cs-challenge__headline">{headline}</h2>
        <div className="cs-challenge__body">
          {description.map((p, idx) => (
            <p key={idx} className="cs-challenge__p">{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
