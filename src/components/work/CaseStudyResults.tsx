'use client';

import React from 'react';
import { MetricItem } from '@/content/projects/types';

interface CaseStudyResultsProps {
  headline: string;
  outcomes: string[];
  metrics?: MetricItem[];
}

export default function CaseStudyResults({ headline, outcomes, metrics }: CaseStudyResultsProps) {
  return (
    <section className="cs-results">
      <div className="cs-results__inner">
        <span className="label">Results</span>
        <h2 className="cs-results__headline">{headline}</h2>

        {/* Business Outcome Points */}
        <div className="cs-results__outcomes">
          {outcomes.map((item, idx) => (
            <div key={idx} className="cs-outcome-item">
              <span className="cs-outcome-item__bullet">•</span>
              <span className="cs-outcome-item__text">{item}</span>
            </div>
          ))}
        </div>

        {/* Contextual Metric Cards */}
        {metrics && metrics.length > 0 && (
          <div className="cs-results__metrics-grid">
            {metrics.map((m, idx) => (
              <div key={idx} className="cs-metric-card">
                <span className="cs-metric-card__val">{m.value}</span>
                <span className="cs-metric-card__label">{m.label}</span>
                {m.detail && <p className="cs-metric-card__detail">{m.detail}</p>}
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
