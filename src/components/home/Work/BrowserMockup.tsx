'use client';

import React, { useState } from 'react';
import { Project } from '@/data/projects';

interface ProjectShowcaseFrameProps {
  projects: Project[];
  activeIndex: number;
}

export default function BrowserMockup({ projects, activeIndex }: ProjectShowcaseFrameProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tilt: strictly capped at 2 degrees max, scale 1.01 max
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rx = ((y - cy) / cy) * -2; // max 2deg rotation
    const ry = ((x - cx) / cx) * 2;
    setTilt({ rx, ry });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div className="work-showcase__mockup-col">
      <div
        className="work-showcase__mockup-wrapper"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
            isHovered ? 1.01 : 1
          })`,
          transition: isHovered
            ? 'transform 0.1s ease-out'
            : 'transform 0.5s ease-out',
        }}
      >
        <div className="work-showcase__clean-frame">
          {/* Product Image Slide Container (No fake browser chrome) */}
          <div className="work-showcase__frame-body">
            {projects.map((proj, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              const isFuture = idx > activeIndex;

              let transformStyle = 'translateX(0) scale(1)';
              if (isPast) transformStyle = 'translateX(60px) scale(0.98)';
              if (isFuture) transformStyle = 'translateX(-60px) scale(0.98)';

              return (
                <div
                  key={proj.id}
                  className={`work-showcase__img-slide ${isActive ? 'is-active' : ''}`}
                  style={{
                    transform: transformStyle,
                    opacity: isActive ? 1 : 0,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="work-showcase__img"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
