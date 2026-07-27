'use client';

import React from 'react';

interface TypographyLayerProps {
  children: React.ReactNode;
}

export default function TypographyLayer({ children }: TypographyLayerProps) {
  return (
    <div className="typography-layer">
      {children}
    </div>
  );
}
