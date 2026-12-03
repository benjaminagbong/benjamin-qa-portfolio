import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    _honey: "",
  });

  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "name") {
      // Accept Unicode letters, spaces, apostrophes, hyphens, and periods.
      // This supports names such as O'Neil, Jean-Luc, and middle initials.
      const trimmedValue = value.trim();
      const namePattern = /^[\p{L}\p{M}]+(?:[ '\u2019.-]*[\p{L}\p{M}]+)*\.?$/u;
      const isValidName =
        value === "" ||
        (trimmedValue.length > 0 && namePattern.test(trimmedValue));

      event.target.setCustomValidity(
        isValidName
          ? ""
          : "Please enter a valid name using letters, spaces, apostrophes, hyphens, or periods only."
      );
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData._honey) return;

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/benjaminagbong23@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            _subject: `Portfolio Contact: ${formData.subject}`,
          }),
        }
      );

      const result = await response.json();

      if (String(result.success) !== "true") {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      setStatus("success");
      setFeedback(
        "Your message has been sent successfully. Thank you for reaching out!"
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        _honey: "",
      });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error.message ||
          "Something went wrong. Please try again or contact me directly by email."
      );
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">

        {/* SECTION HEADING */}

        <div className="section-heading">
          <span> GET IN TOUCH</span>

          <h2>
            Let's build better
            <br />
            software together.
          </h2>

          <p className="contact-intro">
            Looking for a QA Engineer who cares about software
            quality, reliable automation, and delivering better
            user experiences? Let's connect.
          </p>
        </div>

        {/* CONTACT CONTENT */}

        <div className="contact-layout">

          {/* LEFT SIDE */}

          <div className="contact-information">

            <div className="contact-info-heading">
              <h3>Let's start a conversation.</h3>

              <p>
                Whether you have a job opportunity, a project,
                or simply want to connect, I'd be happy to hear
                from you.
              </p>
            </div>

            <div className="contact-grid">

              <a
                href="mailto:benjaminagbong23@gmail.com"
                className="contact-card"
              >
                <span className="contact-label">EMAIL</span>

                <strong>benjaminagbong23@gmail.com</strong>

                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="tel:+2349035364095"
                className="contact-card"
              >
                <span className="contact-label">PHONE</span>

                <strong>+234 903 536 4095</strong>

                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/benjamin-agbong/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <span className="contact-label">LINKEDIN</span>

                <strong>Connect professionally</strong>

                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="https://github.com/benjaminagbong"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <span className="contact-label">GITHUB</span>

                <strong>Explore my repositories</strong>

                <span className="contact-arrow">↗</span>
              </a>

            </div>

            <div className="contact-location">
              <span className="status-dot"></span>

              Available for QA opportunities · Lagos, Nigeria
            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <div className="contact-form-wrapper">

            <div className="contact-form-heading">
              <span className="contact-label">
                SEND A MESSAGE
              </span>

              <h3>Have a project in mind?</h3>

              <p>
                Fill out the form below and I'll get back to you.
              </p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="form-row">

                <div className="form-group">
                  <label htmlFor="contact-name">
                    Full Name
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={100}
                    aria-describedby="contact-name-hint"
                    required
                  />
                  <small id="contact-name-hint" className="form-hint">
                    Use letters; spaces, apostrophes, hyphens, and periods are allowed.
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">
                    Email Address
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </div>

              </div>

              <div className="form-group">
                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={150}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={5000}
                  required
                ></textarea>
              </div>

              {/* HONEYPOT SPAM PROTECTION */}

              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-honey">
                  Leave this field empty
                </label>

                <input
                  id="contact-honey"
                  type="text"
                  name="_honey"
                  value={formData._honey}
                  onChange={handleChange}
                  tabIndex="-1"
                  autoComplete="off"
                />
              </div>

              {feedback && (
                <div
                  className={`form-feedback ${status}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                className="contact-submit"
                disabled={status === "sending"}
              >
                {status === "sending"
                  ? "Sending Message..."
                  : "Send Message"}

                {status !== "sending" && (
                  <span aria-hidden="true"> ↗</span>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;