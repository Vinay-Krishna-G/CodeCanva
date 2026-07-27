'use client';

import React from 'react';
import { CaseStudyData, CaseStudySection } from '@/content/projects/types';
import CaseStudyHero from './CaseStudyHero';
import CaseStudySnapshot from './CaseStudySnapshot';
import CaseStudyProblem from './CaseStudyProblem';
import CaseStudyGoals from './CaseStudyGoals';
import CaseStudyExploration from './CaseStudyExploration';
import CaseStudyFinalProduct from './CaseStudyFinalProduct';
import CaseStudyTechStack from './CaseStudyTechStack';
import CaseStudyResults from './CaseStudyResults';
import CaseStudyTestimonial from './CaseStudyTestimonial';
import CaseStudyGallery from './CaseStudyGallery';
import CaseStudyNextProject from './CaseStudyNextProject';
import Footer from '@/components/Footer';

interface CaseStudyLayoutProps {
  data: CaseStudyData;
}

export default function CaseStudyLayout({ data }: CaseStudyLayoutProps) {
  const renderSection = (section: CaseStudySection, index: number) => {
    switch (section.type) {
      case 'hero':
        return (
          <CaseStudyHero
            key={index}
            number={data.number}
            title={section.title}
            category={section.category}
            tagline={section.tagline}
            role={section.role}
            duration={section.duration}
            industry={section.industry}
            coverImage={section.coverImage}
          />
        );

      case 'snapshot':
        return (
          <CaseStudySnapshot
            key={index}
            client={section.client}
            industry={section.industry}
            services={section.services}
            timeline={section.timeline}
            platform={section.platform}
            liveUrl={section.liveUrl}
          />
        );

      case 'problem':
        return (
          <CaseStudyProblem
            key={index}
            headline={section.headline}
            description={section.description}
          />
        );

      case 'goals':
        return (
          <CaseStudyGoals
            key={index}
            title={section.title}
            goals={section.goals}
          />
        );

      case 'design_exploration':
        return (
          <CaseStudyExploration
            key={index}
            headline={section.headline}
            steps={section.steps}
          />
        );

      case 'final_product':
        return (
          <CaseStudyFinalProduct
            key={index}
            headline={section.headline}
            screens={section.screens}
          />
        );

      case 'tech_stack':
        return (
          <CaseStudyTechStack
            key={index}
            technologies={section.categories}
          />
        );

      case 'results':
        return (
          <CaseStudyResults
            key={index}
            headline={section.headline}
            outcomes={section.outcomes}
            metrics={section.metrics}
          />
        );

      case 'quote':
        return (
          <CaseStudyTestimonial
            key={index}
            testimonial={{
              quote: section.quote,
              author: section.author,
              role: section.role,
            }}
          />
        );

      case 'gallery':
        return (
          <CaseStudyGallery
            key={index}
            gallery={section.items}
          />
        );

      default:
        return null;
    }
  };

  return (
    <article className="case-study-page">
      {/* Polymorphic Section Pipeline */}
      {data.sections.map(renderSection)}

      {/* Next/Prev Navigation */}
      <CaseStudyNextProject
        nextProject={data.nextProject}
        prevProject={data.prevProject}
      />

      <Footer />
    </article>
  );
}
