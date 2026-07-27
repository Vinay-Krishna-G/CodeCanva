'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { getExperienceTier, PerformanceTier } from '../utils/ExperienceTier';

export interface MotionContextType {
  mouse: {
    x: number;
    y: number;
    targetX: number;
    targetY: number;
  };
  velocity: {
    x: number;
    y: number;
  };
  viewport: {
    width: number;
    height: number;
  };
  tier: PerformanceTier;
  isMobile: boolean;
}

const MotionContext = createContext<MotionContextType | null>(null);

export const useMotion = () => {
  const context = useContext(MotionContext);
  if (!context) {
    throw new Error('useMotion must be used within a MotionProvider');
  }
  return context;
};

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const [tier, setTier] = useState<PerformanceTier>('high');
  const [isMobile, setIsMobile] = useState(false);
  const [viewport, setViewport] = useState({ width: 1200, height: 800 });

  const stateRef = useRef<MotionContextType>({
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
    velocity: { x: 0, y: 0 },
    viewport: { width: 1200, height: 800 },
    tier: 'high',
    isMobile: false
  });

  useEffect(() => {
    const checkState = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      const width = window.innerWidth;
      const height = window.innerHeight;
      const vp = { width, height };
      setViewport(vp);
      
      stateRef.current.viewport = vp;
      stateRef.current.isMobile = mobile;

      const detectedTier = getExperienceTier();
      setTier(detectedTier);
      stateRef.current.tier = detectedTier;
    };

    checkState();
    window.addEventListener('resize', checkState, { passive: true });

    const handleMouseMove = (e: MouseEvent) => {
      stateRef.current.mouse.targetX = e.clientX;
      stateRef.current.mouse.targetY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId: number;
    let lastX = 0;
    let lastY = 0;

    const tick = () => {
      const mouse = stateRef.current.mouse;
      
      // Interpolate values
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Calculate velocity
      stateRef.current.velocity.x = mouse.x - lastX;
      stateRef.current.velocity.y = mouse.y - lastY;

      lastX = mouse.x;
      lastY = mouse.y;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', checkState);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const [contextValue, setContextValue] = useState<MotionContextType>({
    mouse: { x: 0, y: 0, targetX: 0, targetY: 0 },
    velocity: { x: 0, y: 0 },
    viewport: { width: 1200, height: 800 },
    tier: 'high',
    isMobile: false
  });

  useEffect(() => {
    setContextValue({
      mouse: stateRef.current.mouse,
      velocity: stateRef.current.velocity,
      viewport,
      tier,
      isMobile
    });
  }, [viewport, tier, isMobile]);

  return (
    <MotionContext.Provider value={contextValue}>
      {children}
    </MotionContext.Provider>
  );
}
