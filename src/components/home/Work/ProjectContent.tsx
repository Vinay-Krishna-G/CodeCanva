'use client';

import React from 'react';
import Link from 'next/link';
import { Project } from '@/data/projects';

interface ProjectContentProps {
  project: Project;
}

export default function ProjectContent({ project }: ProjectContentProps) {
  return (
    <div className="work-showcase__meta-box" key={project.id}>
      <div className="work-showcase__meta-header">
        <span className="work-showcase__num-big">{project.number}</span>
        <div className="work-showcase__titles">
          <h3 className="work-showcase__title">{project.title}</h3>
          <span className="work-showcase__category">
            {project.category} — {project.year}
          </span>
        </div>
      </div>

      <p className="work-showcase__subtitle">{project.subtitle}</p>
      <p className="work-showcase__description">{project.description}</p>

      {/* Deliverable Tags */}
      <div className="work-showcase__tags">
        {project.tags.map((tag) => (
          <span key={tag} className="work-showcase__tag">
            {tag}
          </span>
        ))}
      </div>

      {/* Case Study Link */}
      <Link href={project.href} className="work-showcase__cta">
        <span>View Case Study</span>
        <span className="work-showcase__cta-arrow">→</span>
      </Link>
    </div>
  );
}
