'use client';

import Link from 'next/link';

export default function Contact() {
  return (
    <section className="contact-minimal" id="contact" aria-label="Start a Project">
      <div className="contact-minimal__inner">
        
        <span className="label">Get In Touch</span>

        <h2 className="contact-minimal__headline">
          Let&apos;s build <br />
          something <br />
          meaningful.
        </h2>

        <div className="contact-minimal__action">
          <Link href="mailto:hello@navyug.studio" className="contact-minimal__btn">
            <span>Start a Project</span>
            <span className="contact-minimal__btn-arrow">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
