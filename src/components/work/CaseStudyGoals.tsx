'use client';

import React from 'react';

interface CaseStudyGoalsProps {
  title?: string;
  goals: string[];
}

export default function CaseStudyGoals({ title = 'Project Goals', goals }: CaseStudyGoalsProps) {
  return (
    <section className="cs-goals">
      <div className="cs-goals__inner">
        <span className="label">{title}</span>
        
        <div className="cs-goals__list">
          {goals.map((goal, idx) => (
            <div key={idx} className="cs-goal-item">
              <span className="cs-goal-item__check">✓</span>
              <span className="cs-goal-item__text">{goal}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
