'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useMotion } from '../providers/MotionProvider';

export default function CursorLayer() {
  const pathname = usePathname();
  const { mouse } = useMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (pathname !== '/') return;

    const container = document.querySelector('.scene-container') as HTMLElement;
    if (container) {
      container.style.cursor = 'none';
    }

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    let cursorRafId: number;
    const tick = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;
      }
      cursorRafId = requestAnimationFrame(tick);
    };
    cursorRafId = requestAnimationFrame(tick);

    return () => {
      if (container) {
        container.style.cursor = 'default';
      }
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(cursorRafId);
    };
  }, [pathname, mouse]);

  if (pathname !== '/') return null;

  const size = isHovered ? 40 : 20;

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${size}px`,
        height: `${size}px`,
        border: '1px solid var(--foreground)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 'var(--z-cursor)',
        transform: 'translate3d(0, 0, 0) translate(-50%, -50%)',
        transition: 'width 0.25s var(--spring-soft), height 0.25s var(--spring-soft), background-color 0.25s var(--spring-soft)',
        opacity: isVisible ? 1 : 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: isHovered ? 'var(--hover-surface)' : 'transparent',
      }}
    >
      <div 
        style={{
          width: '4px',
          height: '4px',
          backgroundColor: 'var(--foreground)',
          borderRadius: '50%',
          opacity: isHovered ? 0 : 1,
          transition: 'opacity 0.25s'
        }}
      />
    </div>
  );
}
