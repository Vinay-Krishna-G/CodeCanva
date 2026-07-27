'use client';

import React from 'react';
import { Project } from '@/data/projects';

interface ProgressIndicatorProps {
  projects: Project[];
  activeIndex: number;
  progressPercent: number;
  onSelectProject: (index: number) => void;
}

export default function ProgressIndicator({
  projects,
  activeIndex,
  progressPercent,
  onSelectProject,
}: ProgressIndicatorProps) {
  return (
    <div className="work-showcase__nav-col">
      <div className="work-showcase__nav-indicators">
        {projects.map((p, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={p.id}
              onClick={() => onSelectProject(idx)}
              className={`work-showcase__nav-btn ${isActive ? 'is-active' : ''}`}
              aria-label={`Go to project ${p.number} — ${p.title}`}
            >
              <span className="work-showcase__nav-num">{p.number}</span>
              <span className="work-showcase__nav-line" />
            </button>
          );
        })}
      </div>

      {/* Progress Counter & Bar */}
      <div className="work-showcase__progress-info">
        <span className="work-showcase__progress-text">
          {activeIndex + 1} / {projects.length}
        </span>
        <div className="work-showcase__progress-track">
          <div
            className="work-showcase__progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
