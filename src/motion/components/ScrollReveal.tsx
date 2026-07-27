'use client';

import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  threshold?: number;
  duration?: string;
}

export default function ScrollReveal({
  children,
  delay = 0,
  threshold = 0.1,
  duration = 'var(--motion-slow)'
}: ScrollRevealProps) {
  const { ref, isRevealed } = useReveal(threshold, delay);

  return (
    <div
      ref={ref}
      style={{
        opacity: isRevealed ? 1 : 0,
        transform: isRevealed ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity ${duration} var(--spring-soft), transform ${duration} var(--spring-soft)`,
        willChange: 'opacity, transform'
      }}
    >
      {children}
    </div>
  );
}
