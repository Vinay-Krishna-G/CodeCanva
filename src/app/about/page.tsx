import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | CodeCanva',
  description: 'We believe thoughtful design and careful engineering create products people remember.',
};

export default function AboutPage() {
  return (
    <main className="about-page-wrap">
      {/* Hero */}
      <section className="about-hero" aria-label="About Introduction">
        <span className="label">About</span>
        <h1 className="about-hero-title">
          We believe thoughtful design and careful engineering create products people remember.
        </h1>
      </section>

      {/* Our Belief */}
      <section className="about-section about-beliefs-section" aria-label="Our Beliefs">
        <div className="about-grid">
          <div className="about-label-col">
            <span className="section-eyebrow">Our Beliefs</span>
          </div>
          <div className="about-content-col">
            <div className="belief-block">
              <h2>Design serves business.</h2>
              <p>
                A website’s primary function is to solve business challenges, not chase design trends. True digital craft lies in absolute alignment, clarity, and intent.
              </p>
            </div>
            <div className="belief-block">
              <h2>Simplicity takes discipline.</h2>
              <p>
                It is easy to add visual noise, decorations, and animations. It is hard to remove elements until only what matters is left. We design and build with restraint.
              </p>
            </div>
            <div className="belief-block">
              <h2>Technology is a tool, not the story.</h2>
              <p>
                We code cleanly, using lightweight, native web standards to prioritize performance, accessibility, and reliability over short-lived technical trends.
              </p>
            </div>
            <div className="belief-block">
              <h2>Every detail should have a reason.</h2>
              <p>
                Every spacing decision, line height, image crop, and subtle transition is deliberate. If an element does not serve a functional purpose, we remove it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="about-section about-process-section" aria-label="How We Work">
        <div className="about-grid">
          <div className="about-label-col">
            <span className="section-eyebrow">How We Work</span>
          </div>
          <div className="about-content-col">
            <div className="process-sequence">
              <div className="process-step">
                <span className="process-step-num">01 /</span>
                <div className="process-step-body">
                  <h3>Understand</h3>
                  <p>
                    We start by identifying the core business challenge. We do not brainstorm in isolation; we analyze client needs to establish a clear objective.
                  </p>
                </div>
              </div>
              <div className="process-step">
                <span className="process-step-num">02 /</span>
                <div className="process-step-body">
                  <h3>Design</h3>
                  <p>
                    We create visual systems wrapped around premium typography and content rhythm. We layout responsive spreads, checking every screen width.
                  </p>
                </div>
              </div>
              <div className="process-step">
                <span className="process-step-num">03 /</span>
                <div className="process-step-body">
                  <h3>Build</h3>
                  <p>
                    We write structured, custom code. No templates, no bloated plugins. We build platforms that are fast to load and simple to maintain.
                  </p>
                </div>
              </div>
              <div className="process-step">
                <span className="process-step-num">04 /</span>
                <div className="process-step-body">
                  <h3>Refine</h3>
                  <p>
                    We polish execution details, test motion states, and optimize rendering. We verify performance before releasing the product.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Value */}
      <section className="about-section about-values-section" aria-label="What We Value">
        <div className="about-grid">
          <div className="about-label-col">
            <span className="section-eyebrow">What We Value</span>
          </div>
          <div className="about-content-col">
            <div className="values-grid">
              <div className="value-block">
                <h3>Clarity over complexity.</h3>
                <p>We prefer simple, direct layouts that make information effortless to find.</p>
              </div>
              <div className="value-block">
                <h3>Quality over quantity.</h3>
                <p>We take on a limited number of projects to ensure every build receives focused dedication.</p>
              </div>
              <div className="value-block">
                <h3>Long-term thinking.</h3>
                <p>We build visual identities and code bases that last for years, avoiding short-lived design trends.</p>
              </div>
              <div className="value-block">
                <h3>Careful execution.</h3>
                <p>We pay attention to minute spacing, typography sizes, and layouts across all viewports.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="about-closing" aria-label="Closing Call to Action">
        <p className="about-closing-lead">Every project starts with a conversation.</p>
        <h2 className="about-closing-title">
          Good work<br />starts with<br />good conversations.
        </h2>
        <div className="about-closing-links">
          <a href="mailto:hello@codecanva.com">hello@codecanva.com</a>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
