'use client';

import React from 'react';

interface ScreenItem {
  label: string;
  image: string;
  caption?: string;
}

interface CaseStudyFinalProductProps {
  headline: string;
  screens: ScreenItem[];
}

export default function CaseStudyFinalProduct({ headline, screens }: CaseStudyFinalProductProps) {
  return (
    <section className="cs-final-product">
      <div className="cs-final-product__inner">
        <span className="label">Solution</span>
        <h2 className="cs-final-product__headline">{headline || 'Designed Experience'}</h2>

        <div className="cs-final-product__screens">
          {screens.map((screen, idx) => (
            <div key={idx} className="cs-screen-card">
              <span className="cs-screen-card__label">{screen.label}</span>
              <div className="cs-screen-card__frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={screen.image} alt={screen.label} className="cs-screen-card__img" />
              </div>
              {screen.caption && <p className="cs-screen-card__caption">{screen.caption}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
