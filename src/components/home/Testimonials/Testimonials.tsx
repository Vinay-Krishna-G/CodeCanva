'use client';

interface Quote {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const testimonials: Quote[] = [
  {
    quote: "Working with NavYug felt like having an in-house elite product team. Pure craftsmanship.",
    author: "Elena Rostova",
    role: "Founder",
    company: "PayAtom",
  },
  {
    quote: "They understood our aesthetic vision instantly and built a digital flagship that elevated our brand.",
    author: "Marcello Vance",
    role: "Creative Director",
    company: "Maison Elara",
  },
  {
    quote: "Sub-second load times, flawless motion, and clear communication. The process was effortless.",
    author: "Sarah Chen",
    role: "Product Lead",
    company: "Lumière Jewels",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials-editorial" id="testimonials" aria-label="Testimonials">
      <div className="testimonials-editorial__inner">
        
        <header className="testimonials-editorial__header">
          <span className="label">Endorsements</span>
        </header>

        <div className="testimonials-editorial__list">
          {testimonials.map((item, idx) => (
            <div key={idx} className="testimonial-quote-block">
              <blockquote className="testimonial-quote-block__text">
                “{item.quote}”
              </blockquote>
              
              <div className="testimonial-quote-block__meta">
                <span className="testimonial-quote-block__author">{item.author}</span>
                <span className="testimonial-quote-block__role">
                  {item.role} — <em>{item.company}</em>
                </span>
              </div>
              
              {idx < testimonials.length - 1 && (
                <div className="testimonial-quote-block__divider" />
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
