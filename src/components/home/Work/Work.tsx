'use client';

import { useRef, useState, useEffect } from 'react';
import { projects } from '@/data/projects';
import ProgressIndicator from './ProgressIndicator';
import ProjectContent from './ProjectContent';
import BrowserMockup from './BrowserMockup';

export default function Work() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  // Scroll Controller: calculates normalized progress through sticky section
  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const rect = scrollContainerRef.current.getBoundingClientRect();
      const scrollableHeight = rect.height - window.innerHeight;
      if (scrollableHeight <= 0) return;

      // 0.0 when top hits top of viewport, 1.0 when bottom hits bottom of viewport
      const rawProgress = -rect.top / scrollableHeight;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));
      
      const percent = Math.round(clampedProgress * 100);
      const computedIndex = Math.min(
        projects.length - 1,
        Math.floor(clampedProgress * projects.length)
      );

      if (process.env.NODE_ENV !== 'production') {
        console.log('[Sticky Work Architecture Debug]', {
          containerTop: rect.top,
          containerHeight: rect.height,
          viewportHeight: window.innerHeight,
          scrollY: window.scrollY,
          progress: clampedProgress,
          activeProject: projects[computedIndex]?.title,
        });
      }

      setProgressPercent(percent);
      setActiveIndex(computedIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handler to jump to a specific project by scrolling the page
  const handleSelectProject = (index: number) => {
    if (!scrollContainerRef.current) return;
    const rect = scrollContainerRef.current.getBoundingClientRect();
    const scrollableHeight = rect.height - window.innerHeight;
    const targetFraction = (index + 0.5) / projects.length; // middle of project interval
    const targetScrollTop = window.scrollY + rect.top + targetFraction * scrollableHeight;

    window.scrollTo({
      top: targetScrollTop,
      behavior: 'smooth',
    });
  };

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <section className="work-showcase" id="work">
      {/* Intro Header */}
      <div className="work-showcase__header">
        <div className="work-showcase__header-inner">
          <span className="label">Selected Work</span>
          <h2 className="work-showcase__heading">
            Building products that solve <br />
            real business problems.
          </h2>
        </div>
      </div>

      {/* Sticky Storytelling Stage Container (Pinned viewport section) */}
      <div className="work-showcase__scroll-container" ref={scrollContainerRef}>
        <div className="work-showcase__sticky-stage">
          <div className="work-showcase__stage-inner">
            
            {/* Left Side: Progress & Metadata */}
            <div className="work-showcase__info-col">
              <ProgressIndicator
                projects={projects}
                activeIndex={activeIndex}
                progressPercent={progressPercent}
                onSelectProject={handleSelectProject}
              />
              
              <ProjectContent project={activeProject} />
            </div>

            {/* Right Side: Keynote Browser Mockup */}
            <BrowserMockup projects={projects} activeIndex={activeIndex} />

          </div>
        </div>
      </div>
    </section>
  );
}
