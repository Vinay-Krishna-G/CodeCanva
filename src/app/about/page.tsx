import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'CodeCanva is a small creative studio that builds websites and brand identities for businesses that want to grow.',
};

export default function AboutPage() {
  return (
    <section className="about-section container" style={{ paddingTop: 'calc(var(--nav-h) + var(--pad-y))' }}>
      <div className="about-text">
        <p className="section-label">About Us</p>
        <h1 className="section-title">We build websites that<br />mean business.</h1>
        <p>
          CodeCanva is a small creative studio. We work with founders, restaurants, retailers, and service businesses who want a website that actually represents the quality of what they do.
        </p>
        <p style={{ marginTop: '1rem' }}>
          We keep our process lean, our work focused, and our clients involved at every step. No bloated agencies. No junior handoffs. You work directly with the people building your website.
        </p>
      </div>

      <div className="about-values">
        <h3>What we believe</h3>
        <ul>
          <li>Simplicity is the most sophisticated choice.</li>
          <li>Your clients deserve a premium experience.</li>
          <li>Good design pays for itself.</li>
          <li>Speed matters — on screen and in delivery.</li>
          <li>Real projects replace placeholders.</li>
        </ul>
      </div>
    </section>
  );
}
