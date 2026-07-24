import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | CodeCanva',
  description: 'Start a conversation with CodeCanva. We design and engineer premium websites for growing brands.',
};

export default function ContactPage() {
  return (
    <main className="contact-page-wrap">
      {/* Hero */}
      <section className="contact-hero" aria-label="Contact Introduction">
        <span className="label">Contact</span>
        <h1 className="contact-hero-title">
          Every good project starts with a conversation.
        </h1>
      </section>

      {/* Conversation */}
      <section className="contact-intro-section" aria-label="Let's Explore Possibilities">
        <p className="contact-lead-text">
          Whether you have a new idea, an existing product that needs refinement, or simply want to explore possibilities, we&apos;d love to hear about it.
        </p>
      </section>

      {/* Ways to Reach Us */}
      <section className="contact-channels-section" aria-label="Contact Methods">
        <div className="contact-channels-list">
          <div className="contact-channel-row">
            <span className="channel-label">Email</span>
            <a href="mailto:hello@codecanva.com" className="channel-link">hello@codecanva.com ↗</a>
          </div>
          <div className="contact-channel-row">
            <span className="channel-label">WhatsApp</span>
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="channel-link">Start a conversation ↗</a>
          </div>
          <div className="contact-channel-row">
            <span className="channel-label">Schedule a Call</span>
            <span className="channel-link channel-link--disabled">Coming Soon</span>
          </div>
        </div>
      </section>

      {/* Expectations */}
      <section className="contact-expectations-section" aria-label="What happens next?">
        <div className="contact-grid">
          <div className="contact-label-col">
            <span className="section-eyebrow">What happens next?</span>
          </div>
          <div className="contact-content-col">
            <div className="expectation-step">
              <span className="expectation-num">01</span>
              <p>We&apos;ll understand your goals.</p>
            </div>
            <div className="expectation-step">
              <span className="expectation-num">02</span>
              <p>We&apos;ll discuss possible approaches.</p>
            </div>
            <div className="expectation-step">
              <span className="expectation-num">03</span>
              <p>If we&apos;re a good fit, we&apos;ll build something together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="contact-closing-section" aria-label="Brand Signature">
        <h2 className="contact-closing-title">
          Thoughtful products<br />begin with<br />thoughtful conversations.
        </h2>
        <div className="contact-signature">
          <span>CodeCanva</span>
          <span className="signature-separator">/</span>
          <span>2026</span>
        </div>
      </section>
    </main>
  );
}
