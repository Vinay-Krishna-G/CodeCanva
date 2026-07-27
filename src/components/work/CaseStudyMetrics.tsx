'use client';

import React from 'react';
import { MetricItem } from '@/content/projects/types';

interface CaseStudyMetricsProps {
  metrics: MetricItem[];
}

export default function CaseStudyMetrics({ metrics }: CaseStudyMetricsProps) {
  return (
    <section className="cs-metrics">
      <div className="cs-metrics__inner">
        <span className="label">Impact & Results</span>
        
        <div className="cs-metrics__grid">
          {metrics.map((item, idx) => (
            <div key={idx} className="cs-metric-card">
              <span className="cs-metric-card__val">{item.value}</span>
              <span className="cs-metric-card__label">{item.label}</span>
              {item.detail && <p className="cs-metric-card__detail">{item.detail}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
