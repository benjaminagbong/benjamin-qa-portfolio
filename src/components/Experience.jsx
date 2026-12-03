import "./Experience.css";

const experiences = [
  {
    year: "2021 — PRESENT",
    role: "SOFTWARE QUALITY ASSURANCE ENGINEER",
    type: "QA ENGINEERING",
    company: "",
    description:
      "Quality assurance across web and mobile applications, combining manual testing, automation, API validation, performance testing, and collaboration throughout the SDLC.",
    responsibilities: [
      "Collaborate with Product Owners and stakeholders to review business and functional requirements.",
      "Design and execute comprehensive test plans and test cases.",
      "Perform functional, regression, smoke, integration, and end-to-end testing.",
      "Develop and maintain Cypress automation suites using JavaScript.",
      "Conduct API testing using Postman and automated scripts.",
      "Execute performance and load testing using JMeter.",
      "Perform cross-browser and cross-device testing across desktop, tablet, iOS, and Android.",
      "Track QA metrics and provide release readiness recommendations.",
    ],
  },
  {
    year: "2020 — 2021",
    role: "FULL STACK DEVELOPER",
    type: "FULL STACK DEVELOPMENT",
    company: "Software Developer & Webmaster · KNAB Continental Limited",
    description:
      "Worked across frontend and backend development, building and maintaining web applications with PHP, MySQL, and the MVC architectural pattern.",
    responsibilities: [
      "Developed and maintained frontend and backend functionality using PHP.",
      "Worked with MySQL databases to store, retrieve, and manage application data.",
      "Applied MVC architecture to separate application logic, data handling, and presentation concerns.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">
        <div className="section-heading">
          <span> EXPERIENCE</span>
          <h2>
            Quality across the
            <br />
            software lifecycle.
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={`${experience.year}-${experience.role}`}>
              <div className="experience-marker">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-date">{experience.year}</div>

              <div className="experience-content">
                <div className="experience-top">
                  <div>
                    <span className="experience-type">{experience.type}</span>
                    <h3>{experience.role}</h3>
                    {experience.company && (
                      <p className="experience-company">{experience.company}</p>
                    )}
                  </div>
                </div>

                <p className="experience-description">{experience.description}</p>

                <ul>
                  {experience.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
