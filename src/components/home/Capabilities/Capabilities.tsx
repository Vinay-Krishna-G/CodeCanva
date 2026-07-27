'use client';

import { useState } from 'react';
import { services } from '@/content/services';

export default function Capabilities() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = services[activeIdx];

  return (
    <section className="capabilities-editorial" id="services" aria-label="What We Build">
      <div className="capabilities-editorial__inner">

        {/* Header */}
        <header className="capabilities-editorial__header">
          <span className="label">Capabilities</span>
          <h2 className="capabilities-editorial__heading">What we build.</h2>
        </header>

        {/* Two-Column Editorial Layout */}
        <div className="capabilities-editorial__columns">

          {/* Left Column: Capability List */}
          <div className="capabilities-editorial__left">
            <div className="capabilities-list-box">
              {services.map((item, idx) => {
                const isActive = activeIdx === idx;

                return (
                  <div
                    key={item.num}
                    className={`capability-row ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    tabIndex={0}
                    role="region"
                    aria-label={item.name}
                  >
                    {/* Accent animated indicator line */}
                    <div className="capability-row__accent-line" />

                    <div className="capability-row__content">
                      <div className="capability-row__top-bar">
                        <span className="capability-row__num">{item.num}</span>
                        <h3 className="capability-row__name">{item.name}</h3>
                      </div>

                      {/* Expandable description */}
                      <div className="capability-row__details">
                        <p className="capability-row__description">{item.description}</p>

                        {/* Supporting Technologies */}
                        <div className="capability-row__tech-stack">
                          {item.tech.map((t) => (
                            <span key={t} className="capability-row__tech-pill">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Editorial Preview Image */}
          <div className="capabilities-editorial__right">
            <div className="capabilities-preview-sticky">
              <div className="capabilities-preview-frame">
                {services.map((item, idx) => (
                  <div
                    key={item.num}
                    className={`capabilities-preview-slide ${activeIdx === idx ? 'is-visible' : ''}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="capabilities-preview-img"
                    />
                  </div>
                ))}
              </div>
              <span className="capabilities-preview-label">
                {activeService.num} — {activeService.name}
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
