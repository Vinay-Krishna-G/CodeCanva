import type { Metadata } from 'next';
import ServicesAccordion from '@/components/ServicesAccordion';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Web design, brand identity, AI integration, and strategy — built for growing businesses.',
};

export default function ServicesPage() {
  return (
    <section className="services-section">
      <div className="container">
        <div className="services-intro">
          <p className="section-label">What We Do</p>
          <h1 className="section-title">Services</h1>
          <p>
            We work with founders, retailers, and hospitality businesses who want a premium digital presence without the enterprise price tag.
          </p>
        </div>
        <ServicesAccordion />
      </div>
    </section>
  );
}
