import type { Metadata } from 'next';
import projects from '@/data/projects';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects by CodeCanva — websites and brand identities built for real businesses.',
};

export default function WorkPage() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="page-hero__eyebrow">Portfolio</p>
          <h1 className="page-hero__title">Selected Work</h1>
        </div>
      </div>

      <section className="work-section">
        <div className="work-grid">
          {projects.map(p => (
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
