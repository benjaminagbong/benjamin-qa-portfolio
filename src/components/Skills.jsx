import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Manual Testing",
    description:
      "Systematic testing to validate functionality, usability, reliability, and user experience.",
    skills: [
      "Functional Testing",
      "Regression Testing",
      "Smoke Testing",
      "Integration Testing",
      "End-to-End Testing",
      "Exploratory Testing",
      "Cross-browser Testing",
      "Cross-device Testing",
    ],
  },

  {
    number: "02",
    title: "Test Automation",
    description:
      "Building maintainable automated test suites for reliable and repeatable regression coverage.",
    skills: [
      "Cypress",
      "JavaScript",
      "E2E Automation",
      "Regression Automation",
      "Test Suites",
      "CI/CD Integration",
    ],
  },

  {
    number: "03",
    title: "API & Data Testing",
    description:
      "Validating APIs, authentication, data integrity, and backend interactions.",
    skills: [
      "Postman",
      "REST API Testing",
      "Authentication Testing",
      "Data Validation",
      "SQL",
      "API Automation",
    ],
  },

  {
    number: "04",
    title: "Performance & Quality",
    description:
      "Evaluating application performance, identifying bottlenecks, and improving overall quality.",
    skills: [
      "JMeter",
      "Load Testing",
      "Performance Testing",
      "Defect Management",
      "Test Planning",
      "QA Metrics",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">

        <div className="section-heading">
          <span> QA EXPERTISE</span>

          <h2>
            Testing with purpose.
            <br />
            Engineering with precision.
          </h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>

              <div className="skill-number">
                {group.number}
              </div>

              <h3>{group.title}</h3>

              <p>{group.description}</p>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;