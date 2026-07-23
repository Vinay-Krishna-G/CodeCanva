import type { Metadata } from 'next';
import Link from 'next/link';
import projects from '@/data/projects';

export const metadata: Metadata = {
  title: 'CodeCanva — Websites, Branding & AI Built to Grow Businesses',
  description:
    'CodeCanva is a creative studio building websites, brand identities, and AI tools for growing businesses.',
};

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <p className="hero__eyebrow fade-up">Creative Studio</p>
        <h1 className="hero__title fade-up fade-up-2">
          Websites.<br />Branding.<br /><em>AI.</em>
        </h1>
        <p className="hero__sub fade-up fade-up-3">
          We build digital products that help businesses grow — beautiful, fast, and built to convert.
        </p>
        <Link href="/work" className="hero__cta fade-up fade-up-4">
          View Work
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
        <div className="hero__scroll fade-up fade-up-4">
          <span className="hero__scroll-line" />
          <span>Selected Work</span>
        </div>
      </section>

      {/* Selected Work */}
      <section className="work-section">
        <div className="work-header">
          <div>
            <p className="section-label">Selected Work</p>
            <h2 className="section-title">Recent Projects</h2>
          </div>
          <Link href="/work">View all work →</Link>
        </div>

        <div className="work-grid">
          {featured.map(p => (
            <Link key={p.href} href={p.href} className="card">
              <div className="card__img-wrap" style={{ position: 'relative' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="card__meta">
                <span className="card__title">{p.title}</span>
                <span className="card__cat">{p.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
