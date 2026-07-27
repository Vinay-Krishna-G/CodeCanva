import React from 'react';

export default function StudioBoard() {
  return (
    <section 
      id="services" 
      className="studio-board" 
      style={{ 
        paddingBlock: 'var(--section-pad-y)',
        paddingInline: 'var(--gutter)',
        position: 'relative'
      }}
    >
      <div className="section-header" style={{ marginBottom: 'var(--spacing-md)' }}>
        <span className="section-eyebrow">02 / capabilities</span>
        <h2 className="section-title">Interactive Studio Board</h2>
      </div>
      <p style={{ color: 'var(--foreground-secondary)' }}>
        Interactive workspace mapping capabilities to real digital objects (Sprint 3 preview).
      </p>
    </section>
  );
}
