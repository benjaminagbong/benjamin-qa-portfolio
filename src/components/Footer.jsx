import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer__container">
        <div className="portfolio-footer__main">
          <div className="portfolio-footer__brand">
            <a href="#home" className="portfolio-footer__logo" aria-label="Benjamin Agbong — back to home">
              Benjamin Agbong<span>.</span>
            </a>
            <p className="portfolio-footer__role">Software QA Engineer</p>
            <p className="portfolio-footer__description">
              Passionate about software quality, test automation, and building
              reliable digital experiences through effective testing.
            </p>
          </div>

          <div className="portfolio-footer__navigation">
            <h2 className="portfolio-footer__heading">Quick links</h2>
            <nav className="portfolio-footer__nav" aria-label="Footer navigation">
              {navigationLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="portfolio-footer__connect">
            <h2 className="portfolio-footer__heading">Let’s connect</h2>
            <div className="portfolio-footer__social-links">
              <a
                href="https://www.linkedin.com/in/benjamin-agbong/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://github.com/benjaminagbong"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a href="mailto:benjaminagbong23@gmail.com">
                Email me <span aria-hidden="true">↗</span>
              </a>
            </div>
            <a
              className="portfolio-footer__email"
              href="mailto:benjaminagbong23@gmail.com"
            >
              benjaminagbong23@gmail.com
            </a>
          </div>
        </div>

        <div className="portfolio-footer__bottom">
          <p>© {currentYear} Benjamin Agbong. All rights reserved.</p>
          <p className="portfolio-footer__credit">
            Designed &amp; developed with attention to quality.
          </p>
          <a className="portfolio-footer__back-top" href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
