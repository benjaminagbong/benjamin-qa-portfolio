import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let frameRequested = false;

    const updateActiveSection = () => {
      frameRequested = false;

      const header = document.querySelector(".navbar");
      const headerHeight = header?.getBoundingClientRect().height ?? 80;
      const activationLine = headerHeight + 90;
      let currentSection = "";

      for (const item of navItems) {
        const section = document.querySelector(item.href);
        if (!section) continue;

        const bounds = section.getBoundingClientRect();
        if (bounds.top <= activationLine && bounds.bottom > activationLine) {
          currentSection = item.href;
          break;
        }
      }

      // Keep Contact selected at the very bottom, even if its heading
      // has scrolled above the activation line.
      const nearPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (nearPageBottom) currentSection = "#contact";

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection
      );
    };

    const requestUpdate = () => {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="nav-container">
        <a
            href="#home"
            className="nav-logo"
            onClick={closeMenu}
            aria-label="Benjamin Agbong home"
          >
            <img
              src="/favicon-master.png"
              alt="Benjamin Agbong Logo"
              className="nav-logo-image"
            />
          </a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={menuOpen ? "bar open" : "bar"}></span>
          <span className={menuOpen ? "bar open" : "bar"}></span>
          <span className={menuOpen ? "bar open" : "bar"}></span>
        </button>

        <nav
          id="primary-navigation"
          className={`nav-menu ${menuOpen ? "active" : ""}`}
          aria-label="Primary navigation"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? "active" : ""}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  setActiveSection(item.href);
                  closeMenu();
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a href="#contact" className="nav-cta" onClick={() => {
          setActiveSection("#contact");
          closeMenu();
        }}>
          Let's Talk
        </a>
      </div>
    </header>
  );
}

export default Navbar;
