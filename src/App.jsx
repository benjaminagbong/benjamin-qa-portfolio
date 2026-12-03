import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import QAConsole from './components/QAConsole';
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import AskBenjamin from "./components/AskBenjamin";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import './App.css';
import './HeroRefinements.css';

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        {/* =========================
            HERO SECTION
        ========================= */}

        <section id="home" className="hero">

          {/* HERO CONTENT */}
          <div className="hero-content">

            <div className="hero-status">
              <span className="status-dot"></span>
              5+ YEARS IN SOFTWARE QUALITY
            </div>

            <p className="hero-label">
              SOFTWARE QUALITY ASSURANCE ENGINEER
            </p>

            <h1>
              Benjamin
              <span>Agbong</span>
            </h1>

            <h2>
              Quality-driven software.
              <br />
              Automation-powered confidence.
            </h2>

            <p className="hero-description">
              I help teams deliver reliable web and mobile applications through
              thoughtful manual testing, Cypress automation, API validation,
              and performance testing.
            </p>

            {/* HERO BUTTONS */}
            <div className="hero-buttons">

              <a href="#projects" className="primary-button">
                View My Work
                <span className="button-arrow">↗</span>
              </a>

              <a
                href="/documents/Benjamin-Agbong-QA-Engineer-CV.pdf"
                download="Benjamin-Agbong-QA-Engineer-CV.pdf"
                className="secondary-button"
              >
                Download CV ↓
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>

            </div>

            {/* QA EXPERTISE */}
            <div className="hero-expertise">

              <span>CORE EXPERTISE</span>

              <div className="expertise-list">
                <span>Manual Testing</span>
                <span>Cypress</span>
                <span>API Testing</span>
                <span>JMeter</span>
              </div>

            </div>

          </div>

          {/* HERO VISUAL */}
        <div className="hero-visual">

          {/* PROFESSIONAL PROFILE IMAGE */}
          <div className="hero-profile-image">
            <img
              src="/images/benjamin-profile.webp"
              alt="Benjamin Agbong - Software QA Engineer"
            />
          </div>

          {/* QA CONSOLE */}
          <div className="hero-console">
            <QAConsole />
          </div>

        </div>

        </section>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      <AskBenjamin />
      </main>
    </div>
  );
}

export default App;