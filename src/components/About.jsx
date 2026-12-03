import './About.css';

function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="section-heading">
          <span> ABOUT ME</span>
          <h2>Quality is more than finding bugs.</h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              I am a Software Quality Assurance Engineer with over 5 years
              of experience helping teams deliver reliable, scalable, and
              user-focused software.
            </p>
            <p>
              My experience spans manual and automated testing across web
              and mobile applications, with a strong focus on functional,
              regression, integration, API, and end-to-end testing.
            </p>
            <p>
              I specialize in building and maintaining automated test suites
              with Cypress, validating APIs with Postman, and using JMeter
              for performance and load testing.
            </p>
            <p>
              I work closely with Product Owners, developers, DevOps teams,
              and other stakeholders throughout the SDLC to identify risks
              early, improve test coverage, and support confident release
              decisions.
            </p>
          </div>

          <div className="about-stats" aria-label="Professional highlights">
            <div className="stat-card">
              <strong>5+</strong>
              <span>YEARS EXPERIENCE</span>
            </div>
            <div className="stat-card">
              <strong>3+</strong>
              <span>YEARS CYPRESS</span>
            </div>
            <div className="stat-card">
              <strong>WEB + MOBILE</strong>
              <span>TESTING EXPERIENCE</span>
            </div>
            <div className="stat-card">
              <strong>MANUAL + AUTO</strong>
              <span>TESTING APPROACH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
