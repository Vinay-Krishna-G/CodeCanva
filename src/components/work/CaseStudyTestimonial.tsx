'use client';

import React from 'react';

interface CaseStudyTestimonialProps {
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export default function CaseStudyTestimonial({ testimonial }: CaseStudyTestimonialProps) {
  if (!testimonial) return null;

  return (
    <section className="cs-testimonial">
      <div className="cs-testimonial__inner">
        <span className="label">Client Endorsement</span>
        
        <blockquote className="cs-testimonial__quote">
          “{testimonial.quote}”
        </blockquote>
        
        <div className="cs-testimonial__meta">
          <span className="cs-testimonial__author">{testimonial.author}</span>
          <span className="cs-testimonial__role">{testimonial.role}</span>
        </div>
      </div>
    </section>
  );
}
