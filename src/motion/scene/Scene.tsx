'use client';

import React from 'react';
import GridLayer from '../layers/GridLayer';

export default function Scene({ children }: { children: React.ReactNode }) {

  return (
    <div className="scene-container" style={{ position: 'relative', width: '100%' }}>
      {/* Background Layers */}
      <div 
        className="scene-background" 
        style={{ 
          position: 'fixed', 
          inset: 0, 
          pointerEvents: 'none', 
          zIndex: 'var(--z-background)' 
        }}
      >
        <GridLayer />
      </div>

      {/* Foreground Content */}
      <div 
        className="scene-content" 
        style={{ 
          position: 'relative', 
          zIndex: 'var(--z-content)', 
          width: '100%' 
        }}
      >
        {children}
      </div>
    </div>
  );
}
