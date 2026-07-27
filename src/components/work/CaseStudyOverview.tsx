'use client';

import React from 'react';

interface CaseStudyOverviewProps {
  client: string;
  role: string;
  duration: string;
  liveUrl?: string;
  summary: string;
}

export default function CaseStudyOverview({
  client,
  role,
  duration,
  liveUrl,
  summary,
}: CaseStudyOverviewProps) {
  return (
    <section className="cs-overview">
      <div className="cs-overview__inner">
        
        {/* Meta Metadata Sidebar */}
        <div className="cs-overview__meta">
          <div className="cs-overview__meta-item">
            <span className="cs-overview__meta-label">Client</span>
            <span className="cs-overview__meta-val">{client}</span>
          </div>

          <div className="cs-overview__meta-item">
            <span className="cs-overview__meta-label">Role & Scope</span>
            <span className="cs-overview__meta-val">{role}</span>
          </div>

          <div className="cs-overview__meta-item">
            <span className="cs-overview__meta-label">Duration</span>
            <span className="cs-overview__meta-val">{duration}</span>
          </div>

          {liveUrl && (
            <div className="cs-overview__meta-item">
              <span className="cs-overview__meta-label">Live Site</span>
              <a href={liveUrl} target="_blank" rel="noreferrer" className="cs-overview__link">
                <span>{liveUrl.replace('https://', '')}</span>
                <span className="cs-overview__link-arrow">↗</span>
              </a>
            </div>
          )}
        </div>

        {/* Executive Summary */}
        <div className="cs-overview__summary-box">
          <span className="label">Overview</span>
          <p className="cs-overview__summary-text">{summary}</p>
        </div>

      </div>
    </section>
  );
}
