'use client';

import React from 'react';
import { GalleryItem } from '@/content/projects/types';

interface CaseStudyGalleryProps {
  gallery: GalleryItem[];
}

export default function CaseStudyGallery({ gallery }: CaseStudyGalleryProps) {
  return (
    <section className="cs-gallery">
      <div className="cs-gallery__inner">
        <span className="label">Design Gallery</span>

        <div className="cs-gallery__list">
          {gallery.map((item, idx) => {
            if (item.type === 'pair') {
              return (
                <div key={idx} className="cs-gallery__pair-row">
                  <div className="cs-gallery__pair-img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.caption || 'Project visual'} />
                  </div>
                  {item.image2 && (
                    <div className="cs-gallery__pair-img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image2} alt={item.caption || 'Project visual detail'} />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div key={idx} className={`cs-gallery__item cs-gallery__item--${item.type}`}>
                <div className="cs-gallery__img-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.caption || 'Project visual showcase'} />
                </div>
                {item.caption && <p className="cs-gallery__caption">{item.caption}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
