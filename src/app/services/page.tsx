import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services | CodeCanva',
  description: 'Bespoke web design, brand identity, AI integration, and strategy engineered for intention-driven brands.',
};

export default function ServicesPage() {
  return (
    <main className="services-page-wrap">
      {/* Hero */}
      <section className="services-hero" aria-label="Services Introduction">
        <span className="label">Capabilities</span>
        <h1 className="services-hero-title">
          We design visual systems.<br />
          We engineer custom tools.<br />
          We build to solve problems.
        </h1>
      </section>

      {/* Services List Spread */}
      <section className="services-spread-section" aria-label="Our Services">
        
        {/* Service 01 */}
        <div className="service-spread-block">
          <div className="service-spread-header">
            <span className="service-spread-num">01</span>
            <h2 className="service-spread-name">Web Design & Development</h2>
          </div>
          <div className="service-spread-grid">
            <div className="service-column">
              <h3>What we do</h3>
              <p>
                Bespoke interface design and clean Next.js development. We engineer lightweight, fast, and responsive digital flagships completely custom-coded without templates or shortcuts.
              </p>
            </div>
            <div className="service-column">
              <h3>Why it matters</h3>
              <p>
                Slow, template-based websites signal average standards. A thoughtfully custom-built platform communicates high attention to detail and instantly elevates perceived brand value.
              </p>
            </div>
            <div className="service-column">
              <h3>Case Studies</h3>
              <ul className="service-example-list">
                <li>
                  <Link href="/work#maison-elara" className="service-example-link">
                    <span className="example-title">Maison Elara</span>
                    <span className="example-desc">Premium fashion commerce ↗</span>
                  </Link>
                </li>
                <li>
                  <Link href="/work#ember-oak" className="service-example-link">
                    <span className="example-title">Ember & Oak</span>
                    <span className="example-desc">Boutique dining experience ↗</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service 02 */}
        <div className="service-spread-block">
          <div className="service-spread-header">
            <span className="service-spread-num">02</span>
            <h2 className="service-spread-name">Brand Identity</h2>
          </div>
          <div className="service-spread-grid">
            <div className="service-column">
              <h3>What we do</h3>
              <p>
                Bespoke visual directions including distinct logomarks, carefully curated typography pairings, primary color systems, and comprehensive brand books.
              </p>
            </div>
            <div className="service-column">
              <h3>Why it matters</h3>
              <p>
                Symmetrical, trendy templates are easily forgotten. A distinct visual point-of-view separates you from the competition and makes your business memorable.
              </p>
            </div>
            <div className="service-column">
              <h3>Case Studies</h3>
              <ul className="service-example-list">
                <li>
                  <Link href="/work#maison-elara" className="service-example-link">
                    <span className="example-title">Maison Elara</span>
                    <span className="example-desc">Luxury brand system ↗</span>
                  </Link>
                </li>
                <li>
                  <Link href="/work#form-studio" className="service-example-link">
                    <span className="example-title">Form Studio</span>
                    <span className="example-desc">Architectural visual archive ↗</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service 03 */}
        <div className="service-spread-block">
          <div className="service-spread-header">
            <span className="service-spread-num">03</span>
            <h2 className="service-spread-name">AI Integration</h2>
          </div>
          <div className="service-spread-grid">
            <div className="service-column">
              <h3>What we do</h3>
              <p>
                Embed intelligent search, automation pipelines, custom scrapers, and natural language query models into your customer-facing tools or internal business workflows.
              </p>
            </div>
            <div className="service-column">
              <h3>Why it matters</h3>
              <p>
                Generic visual elements and forms fail to capture user context. Custom conversational layers capture precise, high-intent inquiries and automate backend data collection.
              </p>
            </div>
            <div className="service-column">
              <h3>Case Studies</h3>
              <ul className="service-example-list">
                <li>
                  <Link href="/work#nexus-centre" className="service-example-link">
                    <span className="example-title">Nexus Centre</span>
                    <span className="example-desc">Spatial directories tool ↗</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service 04 */}
        <div className="service-spread-block">
          <div className="service-spread-header">
            <span className="service-spread-num">04</span>
            <h2 className="service-spread-name">Strategy & Consulting</h2>
          </div>
          <div className="service-spread-grid">
            <div className="service-column">
              <h3>What we do</h3>
              <p>
                Perform extensive digital audits, research user behavior patterns, audit conversion logic, and map out intent-driven roadmaps to maximize return on technical capital.
              </p>
            </div>
            <div className="service-column">
              <h3>Why it matters</h3>
              <p>
                Building digital features without business strategy wastes development resources. We align layout components, interface decisions, and animations with clear commercial goals.
              </p>
            </div>
            <div className="service-column">
              <h3>Case Studies</h3>
              <ul className="service-example-list">
                <li>
                  <Link href="/work" className="service-example-link">
                    <span className="example-title">Product Architecture</span>
                    <span className="example-desc">Client positioning roadmaps ↗</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </section>

      {/* Closing CTA */}
      <section className="services-closing" aria-label="Closing Call to Action">
        <p className="services-closing-lead">Every project starts with a conversation.</p>
        <h2 className="services-closing-title">
          Let&apos;s build something people remember.
        </h2>
        <div className="services-closing-links">
          <a href="mailto:hello@codecanva.com">hello@codecanva.com</a>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
