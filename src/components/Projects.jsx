import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "E-LEARNING PLATFORM",
    name: "Actable",
    description:
      "An e-learning platform for aspiring and professional actors, featuring learner and tutor management, learning resources, and administrative controls.",
    focus: [
      "Functional Testing",
      "Admin Dashboard",
      "Role Management",
      "End-to-End Testing",
      "UI/UX Testing",
    ],
    technologies: ["Manual QA", "Cypress", "Postman", "Jira"],
    links: [
      {
        label: "View Platform",
        url: "https://actable.phreetechlabs.com/home",
      },
      {
        label: "Admin Portal",
        url: "https://actable-admin.phreetechlabs.com/auth/login",
      },
    ],
  },

  {
    number: "02",
    category: "E-COMMERCE MARKETPLACE",
    name: "Plaidlife",
    description:
      "An e-commerce marketplace connecting shoppers with artists selling plaid designs and products featuring their designs, supported by administrative tools and payment integration.",
    focus: [
      "Shopping Workflows",
      "Product Management",
      "Designer Onboarding",
      "Payment Integration",
      "Data Validation",
    ],
    technologies: ["Manual QA", "API Testing", "Cypress", "Jira"],
    links: [
      {
        label: "View Marketplace",
        url: "https://plaidlife.com/",
      },
      {
        label: "Admin Portal",
        url: "https://admin.plaidlife.com/",
      },
    ],
  },

  {
    number: "03",
    category: "NO-CODE WEBSITE CONFIGURATION",
    name: "Envlor Self-Config",
    description:
      "A website configuration platform that enables administrators to build, preview, save, and publish websites without writing code, using templates and event scheduling tools.",
    focus: [
      "Website Configuration",
      "Template Rendering",
      "Event Creation",
      "Agenda Scheduling",
      "Publish Workflows",
    ],
    technologies: [
      "Functional QA",
      "UI Testing",
      "Regression Testing",
    ],
    links: [
      {
        label: "View Platform",
        url: "https://envlor.io/",
      },
      {
        label: "Example Website",
        url: "https://qatest26.nhle.events/",
      },
    ],
  },

  {
    number: "04",
    category: "ENTERPRISE EVENT PLATFORMS",
    name: "Event Registration & Conferences",
    description:
      "A collection of event-specific registration, conference, and recognition platforms supporting enterprise events, industry meetings, and partner engagement.",
    focus: [
      "Registration Workflows",
      "Form Validation",
      "Admin Configuration",
      "Data Integrity",
      "Cross-Browser Testing",
    ],
    technologies: [
      "Manual QA",
      "Functional Testing",
      "Regression Testing",
    ],
    links: [
      {
        label: "NFL CPTradeshow",
        url: "https://cptradeshow.nfl.events/",
      },
      {
        label: "WBD Summit",
        url: "https://wbcpsummit.com/",
      },
      {
        label: "ESPN Edge",
        url: "https://espnedgeconferencevip.brightspotapps.com/",
      },
      {
        label: "FIFA Recognition",
        url: "https://tga.recognitionapp.events/",
      },
      {
        label: "FIFA Admin",
        url: "https://tga-recognitionapp-events.brightspotapps.com/",
      },
    ],
  },

  {
  number: "05",
  category: "SKILLS VERIFICATION PLATFORM",
  name: "Awasource",
  description:
    "A skills verification platform for hiring. Candidates prove their skills through role-specific assessments, companies connect with verified talent across Africa, and partners deliver assessments under their own brand or through API integration.",

  
  focus: [
    "Talent Sign Up",
    "API Integration",
    "Hirer Sign Up",
    "Skill Assessment",
    "Talent Verification",
    "Login & Authentication",
    "Admin Dashboard",
    "Talent-Hirer Role Matching",
    "User Dashboard",
  ],

  technologies: [
    "Jira",
    "Spreadsheet",
    "Postman",
  ],

  testing: [
    "Functional Testing",
    "UI/UX Testing",
    "Regression Testing",
    "Confirmation Testing",
    "Exploratory Testing",
    "API Testing with Postman",
  ],

  links: [
    {
      label: "View Platform",
      url: "https://www.awasource.com/",
    },
  ],
},
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <div className="section-heading">
          <span> SELECTED PROJECTS</span>

          <h2>
            Testing real products.
            <br />
            Engineering better quality.
          </h2>

          <p className="projects-intro">
            A selection of web platforms and digital products
            across e-learning, e-commerce, website configuration,
            skills verification, and enterprise event management.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.number}
            >
              <div className="project-card-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              {project.role && (
                <div className="project-role">
                  <span className="project-label">
                    MY ROLE
                  </span>

                  <span>{project.role}</span>
                </div>
              )}

              <div className="project-focus">
                <span className="project-label">
                  QA FOCUS
                </span>

                <div className="project-tags">
                  {project.focus.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              {project.testing && (
                <div className="project-testing">
                  <span className="project-label">TESTING APPROACH</span>
                  <div className="project-tags">
                    {project.testing.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;