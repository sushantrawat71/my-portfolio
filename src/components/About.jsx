/* ── About section — premium redesign ── */

export default function About() {
  return (
    <section className="section ab-section portfolio-section" id="about" aria-labelledby="about-title">
      {/* decorative background */}
      <span className="ab-glow ab-glow--tl" aria-hidden="true" />
      <span className="ab-glow ab-glow--br" aria-hidden="true" />

      <div className="container ab-grid section-content">
        {/* ═══ LEFT COLUMN ═══ */}
        <div className="ab-left">
          {/* Section kicker */}
          <div className="ab-kicker reveal">
            <span className="ab-kicker-text">A Little About Me</span>
            <span className="ab-kicker-line" aria-hidden="true" />
          </div>

          {/* Heading */}
          <h2 className="ab-heading reveal" id="about-title" data-reveal-delay="80ms">
            About Me
          </h2>

          {/* Intro */}
          <p className="ab-intro reveal" data-reveal-delay="160ms">
            Hi, I'm Sushant Rawat, a web developer passionate about building
            responsive, accessible, and easy-to-use websites that solve real problems.
          </p>

          {/* Feature card */}
          <div className="ab-feature reveal" data-reveal-delay="240ms">
            <div className="ab-feature-top">
              <span className="ab-avatar" aria-hidden="true">SR</span>
              <div className="ab-feature-copy">
                <h3 className="ab-feature-title">Turning ideas into real experiences</h3>
                <p className="ab-feature-desc">
                  I enjoy translating ideas into clean interfaces and strengthening my
                  development skills through hands-on projects. I am also developing my
                  Python knowledge while working toward opportunities where I can
                  contribute, learn, and grow as a developer.
                </p>
              </div>
            </div>

            {/* Summary row */}
            <div className="ab-summary">
              <div className="ab-summary-item">
                <span className="ab-summary-label">Focused On</span>
                <span className="ab-summary-value">Web Development</span>
              </div>
              <span className="ab-summary-divider" aria-hidden="true" />
              <div className="ab-summary-item">
                <span className="ab-summary-label">Always Learning</span>
                <span className="ab-summary-value">Python</span>
              </div>
              <span className="ab-summary-divider" aria-hidden="true" />
              <div className="ab-summary-item">
                <span className="ab-summary-label">Open To</span>
                <span className="ab-summary-value">Opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ RIGHT COLUMN ═══ */}
        <div className="ab-right">
          {/* Focus kicker */}
          <div className="ab-kicker reveal" data-reveal-delay="100ms">
            <span className="ab-kicker-text">What I Focus On</span>
            <span className="ab-kicker-line" aria-hidden="true" />
          </div>

          {/* 2×2 focus cards */}
          <div className="ab-focus-grid">
            <div className="ab-focus-card reveal" data-reveal-delay="180ms">
              <span className="ab-focus-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <polyline points="16 18 22 12 16 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="8 6 2 12 8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <h4 className="ab-focus-title">Frontend</h4>
              <p className="ab-focus-desc">
                Building responsive and interactive user interfaces with HTML, CSS, and JavaScript.
              </p>
            </div>

            <div className="ab-focus-card reveal" data-reveal-delay="270ms">
              <span className="ab-focus-icon ab-focus-icon--green" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="3" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  <rect x="2" y="11" width="20" height="5" rx="1.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
                  <circle cx="6" cy="5.5" r="1" fill="currentColor"/>
                  <circle cx="6" cy="13.5" r="1" fill="currentColor"/>
                </svg>
              </span>
              <h4 className="ab-focus-title">Backend (Learning)</h4>
              <p className="ab-focus-desc">
                Exploring backend development and APIs to build full-stack applications in the future.
              </p>
            </div>

            <div className="ab-focus-card reveal" data-reveal-delay="360ms">
              <span className="ab-focus-icon ab-focus-icon--pink" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4 12.5-12.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <h4 className="ab-focus-title">Clean UI</h4>
              <p className="ab-focus-desc">
                I care about clean, accessible, and modern designs that provide a great user experience.
              </p>
            </div>

            <div className="ab-focus-card reveal" data-reveal-delay="450ms">
              <span className="ab-focus-icon ab-focus-icon--yellow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.1 0 2-.9 2-2v-.65c0-.55-.22-1.06-.59-1.41A1.93 1.93 0 0113 16.5c0-1.1.9-2 2-2h2.32c3.04 0 4.68-2.42 4.68-5 0-4.42-4.48-7.5-10-7.5z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="8" cy="11.5" r="1.25" fill="currentColor"/>
                  <circle cx="11" cy="8" r="1.25" fill="currentColor"/>
                  <circle cx="15" cy="8" r="1.25" fill="currentColor"/>
                </svg>
              </span>
              <h4 className="ab-focus-title">Learning Python</h4>
              <p className="ab-focus-desc">
                Currently expanding my skills in Python to solve problems and build interesting projects.
              </p>
            </div>
          </div>

          {/* Quote card */}
          <div className="ab-quote reveal" data-reveal-delay="520ms">
            <span className="ab-quote-mark" aria-hidden="true">"</span>
            <p className="ab-quote-text">
              Constantly learning, building, and improving — one project at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
