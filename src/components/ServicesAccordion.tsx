'use client';

import { useState } from 'react';

const services = [
  {
    num: '01',
    name: 'Web Design & Development',
    body: 'Custom websites built from scratch — fast, responsive, and conversion-focused. No templates. No shortcuts. Every pixel designed to represent your brand with clarity.',
  },
  {
    num: '02',
    name: 'Brand Identity',
    body: 'Logo, typography, colour palette, and brand guidelines. We create visual identities that are distinctive, consistent, and built to last across every touchpoint.',
  },
  {
    num: '03',
    name: 'AI Integration',
    body: 'Practical AI tools embedded into your website or workflow — from intelligent chat to content automation. We make AI work for your business, not the other way around.',
  },
  {
    num: '04',
    name: 'Strategy & Consulting',
    body: 'Not sure where to start? We audit your current digital presence, identify gaps, and map a clear path from where you are to where you want to be.',
  },
];

export default function ServicesClient() {
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (num: string) => setOpen(v => (v === num ? null : num));

  return (
    <div className="services-list" role="list">
      {services.map(s => (
        <div
          key={s.num}
          className={`service-item${open === s.num ? ' open' : ''}`}
          role="listitem"
        >
          <button
            className="service-trigger"
            onClick={() => toggle(s.num)}
            aria-expanded={open === s.num}
            aria-controls={`service-body-${s.num}`}
            id={`service-trigger-${s.num}`}
          >
            <span className="service-num">{s.num}</span>
            <span className="service-name">{s.name}</span>
            <span className="service-icon" aria-hidden>+</span>
          </button>
          <div
            className="service-body"
            id={`service-body-${s.num}`}
            role="region"
            aria-labelledby={`service-trigger-${s.num}`}
          >
            <div className="service-body-inner">
              <p>{s.body}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
