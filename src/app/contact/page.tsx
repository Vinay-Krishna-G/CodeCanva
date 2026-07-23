import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: "Let's build something together. Get in touch with CodeCanva.",
};

export default function ContactPage() {
  return (
    <section
      className="contact-section container"
      style={{ paddingTop: 'calc(var(--nav-h) + var(--pad-y))' }}
    >
      <div>
        <p className="section-label">Get in Touch</p>
        <h1 className="contact-headline">
          Let&apos;s build something together.
        </h1>
        <div className="contact-meta">
          <a href="mailto:hello@codecanva.com">hello@codecanva.com</a>
        </div>
      </div>

      <ContactForm />
    </section>
  );
}
