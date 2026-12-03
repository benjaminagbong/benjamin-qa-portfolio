import { useEffect, useRef, useState } from "react";
import "./AskBenjamin.css";

const starterQuestions = [
  "Tell me about Benjamin's QA experience",
  "What automation tools does he use?",
  "Which projects has he worked on?",
];

const initialMessage = {
  role: "assistant",
  content:
    "Hi! I'm Ask Benjamin, the portfolio FAQ assistant. I can answer common questions about Benjamin's QA experience, skills, projects, certifications, and contact details. What would you like to know?",
};

const faqEntries = [
  {
    id: "experience",
    keywords: ["experience", "background", "years", "career", "qa engineer", "quality assurance", "tell me about benjamin", "professional"],
    answer:
      "Benjamin Agbong is a Software Quality Assurance Engineer with 5+ years of experience (2021–present). His experience covers manual and automated testing across web and mobile applications, including functional, regression, smoke, integration, API, and end-to-end testing. He collaborates with Product Owners, developers, DevOps teams, and stakeholders throughout the SDLC to identify risks and support release decisions.",
  },
  {
    id: "automation",
    keywords: ["automation", "automate", "cypress", "javascript", "automated test", "e2e automation", "ci/cd", "test suite"],
    answer:
      "Benjamin uses Cypress with JavaScript for web test automation. His portfolio lists E2E automation, regression automation, test suite development and maintenance, and CI/CD integration. The About section states 3+ years of Cypress experience.",
  },
  {
    id: "manual",
    keywords: ["manual testing", "functional testing", "regression", "smoke testing", "integration testing", "exploratory", "cross browser", "cross-device", "mobile testing", "ui/ux"],
    answer:
      "Benjamin's manual QA coverage includes functional, regression, smoke, integration, end-to-end, exploratory, cross-browser, and cross-device testing. He tests web and mobile experiences across desktop, tablet, iOS, and Android.",
  },
  {
    id: "api",
    keywords: ["api", "postman", "rest", "endpoint", "authentication testing", "data validation", "sql"],
    answer:
      "Benjamin performs API and data testing using Postman and automated scripts. His listed skills include REST API testing, authentication testing, data validation, SQL, and API automation.",
  },
  {
    id: "performance",
    keywords: ["performance", "load testing", "jmeter", "stress", "scalability", "bottleneck"],
    answer:
      "Benjamin uses JMeter for performance and load testing. His QA skills also include performance evaluation, identifying bottlenecks, test planning, defect management, and QA metrics.",
  },
  {
    id: "projects",
    keywords: ["projects", "project", "portfolio work", "products", "worked on", "client", "actable", "plaidlife", "envlor", "awasource", "event platform"],
    answer:
      "Benjamin's portfolio highlights several projects: Actable, an e-learning platform for actors; Plaidlife, an e-commerce marketplace for plaid designs and products; Envlor Self-Config, a no-code website configuration platform; enterprise event platforms; and Awasource, a skills verification platform. His project work includes functional, UI/UX, regression, E2E, API, admin workflow, and data validation testing, depending on the product.",
  },
  {
    id: "actable",
    keywords: ["actable", "e-learning", "actor", "learner", "tutor"],
    answer:
      "Actable is an e-learning platform for aspiring and professional actors. Benjamin's listed QA focus includes functional testing, admin dashboard testing, role management, end-to-end testing, and UI/UX testing. Tools listed for this project are Manual QA, Cypress, Postman, and Jira. Platform: https://actable.phreetechlabs.com/home — Admin: https://actable-admin.phreetechlabs.com/auth/login",
  },
  {
    id: "plaidlife",
    keywords: ["plaidlife", "plaid life", "e-commerce", "ecommerce", "marketplace", "payment", "designer onboarding"],
    answer:
      "Plaidlife is an e-commerce marketplace connecting shoppers with artists selling plaid designs and products featuring those designs. Benjamin's listed focus includes shopping workflows, product management, designer onboarding, payment integration, and data validation. Marketplace: https://plaidlife.com/ — Admin: https://admin.plaidlife.com/",
  },
  {
    id: "envlor",
    keywords: ["envlor", "self-config", "self config", "no-code", "website builder", "template rendering", "agenda", "event scheduling"],
    answer:
      "Envlor Self-Config is a no-code website configuration platform that lets administrators build, preview, save, and publish websites using templates and event scheduling tools. Benjamin's listed QA focus includes website configuration, template rendering, event creation, agenda scheduling, and publish workflows. Platform: https://envlor.io/ — Example: https://qatest26.nhle.events/",
  },
  {
    id: "event-platforms",
    keywords: ["enterprise event", "event platform", "conference", "registration", "nfl", "wbd", "espn", "fifa"],
    answer:
      "Benjamin's portfolio includes enterprise event platforms such as NFL CPTradeshow, WBD Summit, ESPN Edge, FIFA Recognition, and FIFA Admin. His listed QA focus includes registration workflows, form validation, admin configuration, data integrity, and cross-browser testing.",
  },
  {
    id: "awasource",
    keywords: ["awasource", "skills verification", "hirer", "talent matching", "assessment", "verification platform"],
    answer:
      "Awasource is a skills verification platform. Benjamin's listed QA focus includes talent and hirer sign-up, API integration, assessments, talent verification, login/authentication, admin and user dashboards, and talent-role matching. Tools include Jira, spreadsheets, and Postman. Testing includes functional, UI/UX, regression, confirmation, exploratory, and API testing.",
  },
  {
    id: "certifications",
    keywords: ["certification", "certifications", "certificate", "istqb", "ctfl", "udemy", "course", "training"],
    answer:
      "Benjamin's portfolio lists these certifications and training: ISTQB Certified Tester Foundation Level (completed December 15, 2025); Software Testing Masterclass (2025), Udemy (March 20, 2025); Cypress: Web Automation Testing from Zero to Hero, Udemy (December 1, 2026); and Complete Web Developer Course 2.0, Udemy/Codestars (December 19, 2020).",
  },
  {
    id: "contact",
    keywords: ["contact", "email", "phone", "linkedin", "github", "reach", "connect", "get in touch"],
    answer:
      "You can contact Benjamin by email at benjaminagbong23@gmail.com or phone at +234 903 536 4095. LinkedIn: https://www.linkedin.com/in/benjamin-agbong/ — GitHub: https://github.com/benjaminagbong",
  },
  {
    id: "availability",
    keywords: ["available", "availability", "job", "opportunity", "opportunities", "hire", "hiring", "recruit", "interview", "role"],
    answer:
      "Benjamin's portfolio indicates he is available for QA opportunities and is based in Lagos, Nigeria. For a job opportunity or interview, please contact him at benjaminagbong23@gmail.com or through LinkedIn: https://www.linkedin.com/in/benjamin-agbong/",
  },
  {
    id: "location",
    keywords: ["location", "where", "lagos", "nigeria", "based"],
    answer: "Benjamin is based in Lagos, Nigeria.",
  },
];

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9+#./\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getFaqAnswer(question) {
  const normalized = normalize(question);
  if (!normalized) return "Please enter a question about Benjamin's QA portfolio.";

  if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(normalized)) {
    return "Hello! Ask me about Benjamin's QA experience, manual testing, Cypress automation, API or performance testing, projects, certifications, or how to contact him.";
  }
  if (normalized.includes("thank")) {
    return "You're welcome! If you'd like to discuss a QA opportunity with Benjamin, you can reach him at benjaminagbong23@gmail.com.";
  }

  let bestEntry = null;
  let bestScore = 0;
  for (const entry of faqEntries) {
    let score = 0;
    for (const keyword of entry.keywords) {
      const key = normalize(keyword);
      if (normalized.includes(key)) score += key.includes(" ") ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) return bestEntry.answer;

  return "I can answer common portfolio questions about Benjamin's QA experience, manual testing, Cypress automation, Postman API testing, JMeter performance testing, projects, certifications, and contact details. Try asking about one of those topics, or contact Benjamin directly at benjaminagbong23@gmail.com.";
}

function AskBenjamin() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messageEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [isOpen, messages]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const sendMessage = (value = input) => {
    const text = value.trim();
    if (!text || isLoading) return;

    setMessages((current) => [
      ...current,
      { role: "user", content: text },
      { role: "assistant", content: getFaqAnswer(text) },
    ]);
    setInput("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  const resetChat = () => {
    setMessages([initialMessage]);
    setInput("");
  };

  return (
    <div className="ask-benjamin">
      {isOpen && (
        <section
          className="ask-benjamin-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Ask Benjamin portfolio FAQ assistant"
        >
          <header className="ask-benjamin-header">
            <div className="ask-benjamin-heading">
              <span className="ask-benjamin-avatar" aria-hidden="true">B.</span>
              <div>
                <strong>Ask Benjamin</strong>
                <span><i /> Portfolio FAQ assistant</span>
              </div>
            </div>
            <div className="ask-benjamin-actions">
              <button type="button" onClick={resetChat} aria-label="Start a new conversation" title="New conversation">↻</button>
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat">×</button>
            </div>
          </header>

          <div className="ask-benjamin-messages" aria-live="polite">
            <div className="ask-benjamin-disclaimer">
              Answers are based on information published in Benjamin's portfolio.
            </div>
            {messages.map((message, index) => (
              <div
                className={`ask-benjamin-message ${message.role}`}
                key={`${index}-${message.role}`}
              >
                {message.content}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="ask-benjamin-starters">
                <span>TRY ASKING</span>
                {starterQuestions.map((question) => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => sendMessage(question)}
                  >
                    {question} <span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          <form className="ask-benjamin-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="ask-benjamin-input">Ask a question</label>
            <input
              id="ask-benjamin-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about Benjamin's experience..."
              maxLength={1200}
            />
            <button type="submit" disabled={!input.trim()} aria-label="Send message">
              ↑
            </button>
          </form>
          <div className="ask-benjamin-footer">Instant FAQ answers · No API credits needed</div>
        </section>
      )}

      <button
        type="button"
        className={`ask-benjamin-launcher ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Ask Benjamin chat" : "Open Ask Benjamin chat"}
      >
        {isOpen ? <span>×</span> : <><span className="launcher-spark">✳</span><span>Ask Benjamin</span></>}
      </button>
    </div>
  );
}

export default AskBenjamin;
