import Link from 'next/link';
import projects from '@/data/projects';

export default function Home() {
  return (
    <main>

      {/* ════════════════════════════════════════════════════════
          VIEWPORT 1 — HERO
          Art direction: type fills the space.
          Top bar balances left/right. Hairline separates bottom.
      ════════════════════════════════════════════════════════ */}
      <section className="hero" aria-label="Introduction">

        {/* Top: studio label left, year right */}
        <div className="hero__top" aria-hidden="true">
          <span className="label">Creative Studio</span>
          <span className="label">Est. 2024</span>
        </div>

        {/* Middle: the typographic mass */}
        <div className="hero__body">
          <h1 className="hero__headline">
            <span>We make</span>
            <span>businesses</span>
            <em>beautiful.</em>
          </h1>
        </div>

        {/* Bottom: descriptor left · scroll right */}
        <div className="hero__foot">
          <p className="hero__descriptor">
            CodeCanva builds websites, brand identities, and AI tools
            for businesses that want to grow with intention.
          </p>
          <a href="#work" className="hero__scroll" aria-label="Scroll to selected work">
            Selected Work
            <span className="hero__arrow" aria-hidden="true">↓</span>
          </a>
        </div>

      </section>


      {/* ════════════════════════════════════════════════════════
          VIEWPORTS 2–4 — WORK EXHIBITION
          Each project has its own composition.
          Not a grid. A curated exhibition.
      ════════════════════════════════════════════════════════ */}
      <section className="exhibition" id="work" aria-label="Selected Work">

        <header className="exhibition__header">
          <span className="label">Selected Work</span>
          <span className="label">{projects.length} Projects</span>
        </header>

        {/* ── Slot 1: Large image left (65%), caption bottom-right ── */}
        <div className="exhibit-1">
          <Link href={projects[0].href} className="exhibit__item" aria-label={projects[0].title}>
            <div className="exhibit__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={projects[0].image} alt={projects[0].title} loading="eager" />
            </div>
          </Link>
          <div className="exhibit__caption">
            <span className="exhibit__num">01</span>
            <h2 className="exhibit__title">{projects[0].title}</h2>
            <span className="exhibit__cat">{projects[0].category}</span>
            <Link href={projects[0].href} className="exhibit__arrow" aria-label={`View ${projects[0].title}`}>
              View project →
            </Link>
          </div>
        </div>

        {/* ── Slot 2: Large number + caption left, image right (offset down) ── */}
        <div className="exhibit-2">
          <div className="exhibit__caption">
            <span className="exhibit__num">02</span>
            <h2 className="exhibit__title">{projects[1].title}</h2>
            <span className="exhibit__cat">{projects[1].category}</span>
            <Link href={projects[1].href} className="exhibit__arrow" aria-label={`View ${projects[1].title}`}>
              View project →
            </Link>
          </div>
          <Link href={projects[1].href} className="exhibit__item" aria-label={projects[1].title}>
            <div className="exhibit__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={projects[1].image} alt={projects[1].title} loading="lazy" />
            </div>
          </Link>
        </div>

        {/* ── Slot 3: Full-bleed image, caption overlay ── */}
        <div className="exhibit-3">
          <Link href={projects[2].href} className="exhibit__item" aria-label={projects[2].title}>
            <div className="exhibit__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={projects[2].image} alt={projects[2].title} loading="lazy" />
            </div>
          </Link>
          <div className="exhibit__caption">
            <span className="exhibit__num">03</span>
            <h2 className="exhibit__title">{projects[2].title}</h2>
            <span className="exhibit__cat">{projects[2].category}</span>
          </div>
        </div>

        {/* ── Slot 4: Pair — unequal widths, portrait/landscape tension ── */}
        <div className="exhibit-4">
          <Link href={projects[3].href} className="exhibit__item" aria-label={projects[3].title}>
            <div className="exhibit__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={projects[3].image} alt={projects[3].title} loading="lazy" />
            </div>
            <div className="exhibit__caption">
              <span className="exhibit__num">04</span>
              <h2 className="exhibit__title">{projects[3].title}</h2>
              <span className="exhibit__cat">{projects[3].category}</span>
            </div>
          </Link>
          <Link href={projects[4].href} className="exhibit__item" aria-label={projects[4].title}>
            <div className="exhibit__img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={projects[4].image} alt={projects[4].title} loading="lazy" />
            </div>
            <div className="exhibit__caption">
              <span className="exhibit__num">05</span>
              <h2 className="exhibit__title">{projects[4].title}</h2>
              <span className="exhibit__cat">{projects[4].category}</span>
            </div>
          </Link>
        </div>

      </section>


      {/* ════════════════════════════════════════════════════════
          VIEWPORT 5 — CAPABILITIES
          Typography as interface. Dentsu-style.
          The text is the design.
      ════════════════════════════════════════════════════════ */}
      <section className="capabilities" aria-label="What We Do">

        <header className="capabilities__header">
          <span className="label">What We Do</span>
        </header>

        {[
          { num: '01', name: 'Web Design & Development' },
          { num: '02', name: 'Brand Identity'           },
          { num: '03', name: 'AI Integration'           },
          { num: '04', name: 'Strategy'                 },
        ].map(c => (
          <div key={c.num} className="capability" role="listitem">
            <span className="capability__num">{c.num}</span>
            <span className="capability__name">{c.name}</span>
            <span className="capability__icon" aria-hidden="true">→</span>
          </div>
        ))}

      </section>


      {/* ════════════════════════════════════════════════════════
          VIEWPORT 6 — STUDIO PHILOSOPHY
          One thought. Label left. Quote right. Nothing competes.
      ════════════════════════════════════════════════════════ */}
      <section className="philosophy" aria-label="Studio Philosophy">

        <div className="philosophy__aside">
          <span className="label">Philosophy</span>
        </div>

        <div>
          <blockquote className="philosophy__quote">
            &ldquo;The website is the frame.
            The client work is the art.&rdquo;
          </blockquote>
          <p className="philosophy__attribution">
            We believe the best business decision a growing company can make
            is investing in how they present themselves to the world.
            Design isn&apos;t decoration — it&apos;s trust, built at first glance.
          </p>
        </div>

      </section>


      {/* ════════════════════════════════════════════════════════
          VIEWPORT 7 — CONTACT FINALE
          The last emotional screen of the story.
          Not a form. Three ways to start a conversation.
      ════════════════════════════════════════════════════════ */}
      <section className="contact-finale" aria-label="Contact">

        <div className="contact-finale__top">
          <h2 className="contact-finale__headline">
            Let&apos;s build<br />something<br />memorable.
          </h2>
          <p className="contact-finale__sub">
            We work with founders, restaurants, retailers, and service
            businesses who want a digital presence that matches the quality
            of what they actually do.
          </p>
        </div>

        <div className="contact-methods">
          <a
            href="mailto:hello@codecanva.com"
            className="contact-method"
          >
            <span className="contact-method__label">Email</span>
            <span className="contact-method__value">hello@codecanva.com</span>
            <span className="contact-method__arrow" aria-hidden="true">→</span>
          </a>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="contact-method"
          >
            <span className="contact-method__label">WhatsApp</span>
            <span className="contact-method__value">Send a message</span>
            <span className="contact-method__arrow" aria-hidden="true">→</span>
          </a>

          <a
            href="#"
            className="contact-method"
            aria-label="Schedule a call (coming soon)"
          >
            <span className="contact-method__label">Schedule</span>
            <span className="contact-method__value">Book a 30-min call</span>
            <span className="contact-method__arrow" aria-hidden="true">→</span>
          </a>
        </div>

      </section>


      {/* ════════════════════════════════════════════════════════
          FOOTER — one line
      ════════════════════════════════════════════════════════ */}
      <footer className="site-footer">
        <Link href="/" className="site-footer__logo">CodeCanva</Link>
        <p className="site-footer__meta">
          © {new Date().getFullYear()} CodeCanva. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
