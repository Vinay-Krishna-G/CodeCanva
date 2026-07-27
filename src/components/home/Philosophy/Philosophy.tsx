'use client';

export default function Philosophy() {
  return (
    <section className="about-minimal" id="about" aria-label="About NavYug">
      <div className="about-minimal__inner">
        
        {/* Label */}
        <span className="label">About</span>

        {/* Core Statement */}
        <h2 className="about-minimal__statement">
          Meaningful digital experiences <br />
          require thoughtful engineering.
        </h2>

        {/* Minimal Grid Stats */}
        <div className="about-minimal__stats-grid">
          <div className="about-stat">
            <span className="about-stat__label">Founded</span>
            <span className="about-stat__value">2025</span>
          </div>

          <div className="about-stat">
            <span className="about-stat__label">Projects</span>
            <span className="about-stat__value">20+</span>
          </div>

          <div className="about-stat">
            <span className="about-stat__label">Technologies</span>
            <span className="about-stat__value">30+</span>
          </div>

          <div className="about-stat">
            <span className="about-stat__label">Clients</span>
            <span className="about-stat__value">Global</span>
          </div>
        </div>

      </div>
    </section>
  );
}
