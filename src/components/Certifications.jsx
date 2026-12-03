import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./Certifications.css";

const certifications = [
  {
    number: "01",
    title: "ISTQB Certified Tester Foundation Level",
    provider: "ISTQB / Brightest GmbH",
    category: "SOFTWARE TESTING",
    date: "December 15, 2025",
    description:
      "Internationally recognized Foundation Level certification covering software testing fundamentals, test design, test management and the software development lifecycle.",
    image: "/certificates/istqb-ctfl.webp",
    featured: true,
  },
  {
    number: "02",
    title: "Software Testing Masterclass (2025)",
    provider: "Udemy",
    category: "QUALITY ASSURANCE",
    date: "March 20, 2025",
    description:
      "Professional training in software testing concepts and practices, delivered by Ozan Ilhan.",
    image: "/certificates/software-testing-masterclass.webp",
    featured: true,
  },
  {
    number: "03",
    title: "Cypress: Web Automation Testing from Zero to Hero",
    provider: "Udemy",
    category: "TEST AUTOMATION",
    date: "December 1, 2026",
    description:
      "Practical training in Cypress web automation and end-to-end testing, delivered by Artem Bondar.",
    image: "/certificates/cypress-web-automation.webp",
    featured: true,
  },
  {
    number: "04",
    title: "Complete Web Developer Course 2.0",
    provider: "Udemy / Codestars",
    category: "SOFTWARE DEVELOPMENT",
    date: "December 19, 2020",
    description:
      "Full-stack web development training covering web development concepts and practical implementation.",
    image: "/certificates/complete-web-developer-course.webp",
    featured: false,
  },
];

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] =
    useState(null);

  useEffect(() => {
    if (!selectedCertificate) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedCertificate]);

  return (
    <section
      id="certifications"
      className="certifications-section"
    >
      <div className="section-container">
        <div className="section-heading">
          <span> CERTIFICATIONS</span>

          <h2>
            Learning continuously.
            <br />
            Improving constantly.
          </h2>

          <p className="certifications-intro">
            Professional certifications and training supporting
            my continued growth in software quality assurance,
            automation, and software development.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((certification) => (
            <article
              className={`certification-card ${
                certification.featured ? "featured" : ""
              }`}
              key={certification.number}
            >
              <div className="certification-top">
                <span className="certification-number">
                  {certification.number}
                </span>

                <span className="certification-category">
                  {certification.category}
                </span>
              </div>

              <button
                type="button"
                className="certificate-preview"
                onClick={() =>
                  setSelectedCertificate(certification)
                }
                aria-label={`Preview ${certification.title}`}
              >
                <img
                  src={certification.image}
                  alt={`${certification.title} certificate`}
                  loading="lazy"
                />

                <span className="certificate-preview-overlay">
                  View Certificate ↗
                </span>
              </button>

              <div className="certification-details">
                <h3>{certification.title}</h3>

                <p className="certification-provider">
                  {certification.provider}
                </p>

                <p className="certification-description">
                  {certification.description}
                </p>

                <div className="certification-date">
                  <span>COMPLETED</span>
                  <strong>{certification.date}</strong>
                </div>

                <button
                  type="button"
                  className="view-certificate-button"
                  onClick={() =>
                    setSelectedCertificate(certification)
                  }
                >
                  View Original Certificate ↗
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCertificate &&
      createPortal(
        <div
          className="certificate-modal"
          onClick={() => setSelectedCertificate(null)}
          role="presentation"
        >
          <div
            className="certificate-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="certificate-modal-header">
              <div>
                <h3>{selectedCertificate.title}</h3>
                <p>{selectedCertificate.provider}</p>
              </div>

              <button
                type="button"
                className="certificate-modal-close"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
              >
                ×
              </button>
            </div>

            <img
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} full certificate`}
              className="certificate-modal-image"
            />

            <div className="certificate-modal-footer">
              <span>{selectedCertificate.date}</span>

              <a
                href={selectedCertificate.image}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Full Image ↗
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}

export default Certifications;