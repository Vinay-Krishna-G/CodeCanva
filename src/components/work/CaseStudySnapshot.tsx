'use client';

import React from 'react';

interface CaseStudySnapshotProps {
  client: string;
  industry: string;
  services: string[];
  timeline: string;
  platform: string;
  liveUrl?: string;
}

export default function CaseStudySnapshot({
  client,
  industry,
  services,
  timeline,
  platform,
  liveUrl,
}: CaseStudySnapshotProps) {
  return (
    <section className="cs-snapshot">
      <div className="cs-snapshot__inner">
        <span className="label">Overview</span>
        
        <div className="cs-snapshot__rows">
          <div className="cs-snapshot__row">
            <span className="cs-snapshot__k">Client</span>
            <span className="cs-snapshot__v">{client}</span>
          </div>

          <div className="cs-snapshot__row">
            <span className="cs-snapshot__k">Industry</span>
            <span className="cs-snapshot__v">{industry}</span>
          </div>

          <div className="cs-snapshot__row">
            <span className="cs-snapshot__k">Services</span>
            <span className="cs-snapshot__v">{services.join(' • ')}</span>
          </div>

          <div className="cs-snapshot__row">
            <span className="cs-snapshot__k">Timeline</span>
            <span className="cs-snapshot__v">{timeline}</span>
          </div>

          <div className="cs-snapshot__row">
            <span className="cs-snapshot__k">Platform</span>
            <span className="cs-snapshot__v">{platform}</span>
          </div>

          {liveUrl && (
            <div className="cs-snapshot__row">
              <span className="cs-snapshot__k">Live URL</span>
              <a href={liveUrl} target="_blank" rel="noreferrer" className="cs-snapshot__link">
                <span>{liveUrl.replace('https://', '')}</span>
                <span>↗</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
