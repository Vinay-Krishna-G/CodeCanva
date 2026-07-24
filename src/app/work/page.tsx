import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work | CodeCanva',
  description: 'Selected case studies by CodeCanva — editorial stories of digital flagships, brands, and tools built for real businesses.',
};

export default function WorkPage() {
  return (
    <main className="work-page-wrap">
      {/* Hero */}
      <section className="work-hero" aria-label="Work Introduction">
        <span className="label">Selected Work</span>
        <h1 className="work-hero-title">
          Every project begins with a business problem, not a design trend.
        </h1>
      </section>

      {/* Project Index */}
      <section className="work-index-section" aria-label="Project Index">
        <div className="work-index-list">
          <a href="#maison-elara" className="work-index-row">
            <span className="work-index-num">01</span>
            <span className="work-index-title">Maison Elara</span>
            <span className="work-index-cat">Boutique Fashion</span>
            <span className="work-index-desc">A premium e-commerce experience for a modern fashion brand.</span>
            <span className="work-index-year">2026</span>
          </a>
          <a href="#ember-oak" className="work-index-row">
            <span className="work-index-num">02</span>
            <span className="work-index-title">Ember & Oak</span>
            <span className="work-index-cat">Restaurant</span>
            <span className="work-index-desc">A custom reservation flow wrapped in low-light editorial photography.</span>
            <span className="work-index-year">2026</span>
          </a>
          <a href="#lumiere-jewels" className="work-index-row">
            <span className="work-index-num">03</span>
            <span className="work-index-title">Lumière Jewels</span>
            <span className="work-index-cat">Jewelry Showcase</span>
            <span className="work-index-desc">A slow-paced, dark-mode exhibition for bespoke luxury ornaments.</span>
            <span className="work-index-year">2026</span>
          </a>
        </div>
      </section>

      {/* Case Study 01: Maison Elara */}
      <section id="maison-elara" className="case-study-section" aria-label="Maison Elara Case Study">
        <div className="case-study-grid">
          <div className="case-study-visual">
            <div className="case-study-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/project-boutique.jpg" alt="Maison Elara Digital Flagship" />
            </div>
          </div>
          <div className="case-study-content">
            <span className="case-study-num">01 / Maison Elara</span>
            <h2 className="case-study-headline">Elevating boutique fashion with pure digital aesthetics.</h2>
            
            <div className="case-study-narrative">
              <div className="narrative-block">
                <h3>Challenge</h3>
                <p>
                  Maison Elara needed an online presence that reflected the quality of its products. Existing fashion stores often overwhelmed customers with promotions and clutter, reducing the perceived value of premium collections.
                </p>
              </div>
              <div className="narrative-block">
                <h3>Approach</h3>
                <p>
                  Rather than adding more interface elements, we removed them. Every spacing decision, interaction, and transition was designed to keep attention on the products.
                </p>
              </div>
              <div className="narrative-block">
                <h3>Result</h3>
                <p>
                  The outcome is an experience that feels calm, premium, and intentionally crafted—allowing the brand to communicate quality before a single product is purchased.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study 02: Ember & Oak */}
      <section id="ember-oak" className="case-study-section" aria-label="Ember & Oak Case Study">
        <div className="case-study-grid case-study-grid--reverse">
          <div className="case-study-content">
            <span className="case-study-num">02 / Ember & Oak</span>
            <h2 className="case-study-headline">A moody digital experience for a fire-inspired wood-fired steakhouse.</h2>
            
            <div className="case-study-narrative">
              <div className="narrative-block">
                <h3>Challenge</h3>
                <p>
                  Standard reservation platforms commoditize dining experiences. Ember & Oak needed a digital entrance that established their firewood theme and culinary craft before the guest ever set foot in the building.
                </p>
              </div>
              <div className="narrative-block">
                <h3>Approach</h3>
                <p>
                  We created a custom reservation flow wrapped in low-light editorial photography and dynamic menus. The interface is optimized to sell the atmosphere before the table is booked.
                </p>
              </div>
              <div className="narrative-block">
                <h3>Result</h3>
                <p>
                  An immersive booking experience that acts as a digital flagship—retaining customers on reservation steps and filling slots weeks in advance.
                </p>
              </div>
            </div>
          </div>
          <div className="case-study-visual">
            <div className="case-study-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/project-restaurant.jpg" alt="Ember & Oak digital experience" />
            </div>
          </div>
        </div>
      </section>

      {/* Case Study 03: Lumière Jewels */}
      <section id="lumiere-jewels" className="case-study-section" aria-label="Lumière Jewels Case Study">
        <div className="case-study-grid">
          <div className="case-study-visual">
            <div className="case-study-img-container">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/project-jewelry.jpg" alt="Lumière Jewels material showcase" />
            </div>
          </div>
          <div className="case-study-content">
            <span className="case-study-num">03 / Lumière Jewels</span>
            <h2 className="case-study-headline">Cinematic, slow-paced showcase for high-end luxury ornaments.</h2>
            
            <div className="case-study-narrative">
              <div className="narrative-block">
                <h3>Challenge</h3>
                <p>
                  High-end luxury jewelry is defined by subtle details, craftsmanship, and materials. Traditional grid listings fail to communicate the tactile quality and light-refraction of bespoke ornaments.
                </p>
              </div>
              <div className="narrative-block">
                <h3>Approach</h3>
                <p>
                  We built a slow-paced, asymmetrical showcase utilizing deep dark values and large immersive close-ups. Navigation transitions behave like private showroom viewings.
                </p>
              </div>
              <div className="narrative-block">
                <h3>Result</h3>
                <p>
                  A focused digital showcase that elevates engagement time and captures high-value sales leads without generic commercial clutter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="work-closing" aria-label="Closing Call to Action">
        <p className="work-closing-lead">Every project starts with a conversation.</p>
        <h2 className="work-closing-title">
          Let&apos;s build something people remember.
        </h2>
        <div className="work-closing-links">
          <a href="mailto:hello@codecanva.com">hello@codecanva.com</a>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
