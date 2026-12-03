describe("Benjamin Agbong - QA Portfolio", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("PORT-001: Loads the homepage and hero content", () => {
    cy.get("#home").should("be.visible");
    cy.contains("h1", "Benjamin").should("be.visible");
    cy.contains("SOFTWARE QUALITY ASSURANCE ENGINEER").should("be.visible");
    cy.contains("Quality-driven software.").should("be.visible");
    cy.contains("Automation-powered confidence.").should("be.visible");
    cy.get(".hero-profile-image img")
      .should("be.visible")
      .and("have.attr", "alt", "Benjamin Agbong - Software QA Engineer")
      .and(($img) => expect($img[0].naturalWidth).to.be.greaterThan(0));
    cy.get(".hero-console .qa-console").should("be.visible");
    cy.contains("a.primary-button", "View My Work")
      .should("have.attr", "href", "#projects");
    cy.contains("a", "Download CV")
      .should("have.attr", "href", "/documents/Benjamin-Agbong-QA-Engineer-CV.pdf")
      .and("have.attr", "download");
    cy.contains("a", "Contact Me").should("have.attr", "href", "#contact");
  });

  [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Certifications", "#certifications"],
    ["Contact", "#contact"],
  ].forEach(([label, hash], index) => {
    it(`PORT-${String(index + 2).padStart(3, "0")}: Navigates to ${label} and marks it active`, () => {
      cy.get(`.nav-menu a[href="${hash}"]`).click();
      cy.location("hash").should("eq", hash);
      cy.get(`.nav-menu a[href="${hash}"]`)
        .should("have.class", "active")
        .and("have.attr", "aria-current", "location");
      cy.get(hash).should("exist");
    });
  });

  it("PORT-008: Opens, navigates, and closes the mobile menu", () => {
    cy.viewport(375, 812);
    cy.get(".menu-toggle")
      .should("be.visible")
      .and("have.attr", "aria-expanded", "false")
      .click()
      .and("have.attr", "aria-expanded", "true");
    cy.get(".nav-menu.active").should("be.visible");
    cy.get('.nav-menu a[href="#projects"]').click();
    cy.location("hash").should("eq", "#projects");
    cy.get(".menu-toggle").should("have.attr", "aria-expanded", "false");
    cy.get(".nav-menu").should("not.have.class", "active");
  });

  it("PORT-009: Displays all desktop navigation links", () => {
    cy.viewport(1440, 900);
    cy.get(".nav-menu").should("be.visible");
    ["about", "skills", "experience", "projects", "certifications", "contact"].forEach((id) => {
      cy.get(`.nav-menu a[href="#${id}"]`).should("be.visible");
    });
    cy.get(".nav-cta").should("be.visible");
  });

  it("PORT-010: Displays project cards and safe external links", () => {
    cy.get("#projects").within(() => {
      cy.contains("Actable").should("be.visible");
      cy.contains("Plaidlife").should("be.visible");
      cy.contains("Envlor Self-Config").should("be.visible");
      cy.get('a[target="_blank"]').should("have.length.greaterThan", 0).each(($link) => {
        cy.wrap($link).should("have.attr", "href").and("match", /^https?:\/\//);
        cy.wrap($link).should("have.attr", "rel").and("include", "noopener").and("include", "noreferrer");
      });
    });
  });

  it("PORT-011: Displays the certificate cards and opens a certificate preview", () => {
    cy.get("#certifications").should("be.visible");
    cy.get(".certification-card").should("have.length", 4);
    cy.contains("ISTQB Certified Tester Foundation Level").should("be.visible");
    cy.contains("Cypress: Web Automation Testing from Zero to Hero").should("be.visible");

    cy.get('.certificate-preview[aria-label*="ISTQB"]').click();
    cy.get('.certificate-modal [role="dialog"]')
      .should("be.visible")
      .and("have.attr", "aria-modal", "true");
    cy.get(".certificate-modal-image")
      .should("be.visible")
      .and("have.attr", "src", "/certificates/istqb-ctfl.webp");
    cy.get(".certificate-modal-close").click();
    cy.get(".certificate-modal").should("not.exist");
  });

  it("PORT-012: Closes certificate preview with Escape", () => {
    cy.get('.certificate-preview[aria-label*="Cypress"]').click();
    cy.get(".certificate-modal").should("exist");
    cy.get("body").type("{esc}");
    cy.get(".certificate-modal").should("not.exist");
  });

  it("PORT-013: Validates the contact name against numbers and invalid symbols", () => {
    cy.get("#contact-name").scrollIntoView().type("Ben123!");
    cy.get("#contact-name").should(($input) => {
      expect($input[0].validity.customError).to.equal(true);
      expect($input[0].validationMessage).to.contain("valid name");
    });
    cy.get("#contact-name").clear().type("Jean-Luc O'Neil");
    cy.get("#contact-name").should(($input) => {
      expect($input[0].validity.customError).to.equal(false);
      expect($input[0].checkValidity()).to.equal(true);
    });
  });

  it("PORT-014: Applies required and email format validation to contact fields", () => {
    cy.get("#contact-name").scrollIntoView();
    cy.get("#contact-email").type("not-an-email");
    cy.get("#contact-email").should(($input) => {
      expect($input[0].validity.typeMismatch).to.equal(true);
    });
    cy.get("#contact-email").clear().type("qa@example.com");
    cy.get("#contact-email").should(($input) => {
      expect($input[0].validity.typeMismatch).to.equal(false);
    });
    cy.get("#contact-subject").should("have.attr", "required");
    cy.get("#contact-message").should("have.attr", "required");
  });

  it("PORT-015: Opens Ask Benjamin and returns a FAQ answer", () => {
    cy.get('.ask-benjamin-launcher[aria-label="Open Ask Benjamin chat"]').click();
    cy.get('.ask-benjamin-panel[role="dialog"]').should("be.visible");
    cy.get(".ask-benjamin-starters").should("be.visible");
    cy.contains("button", "What automation tools does he use?").click();
    cy.get(".ask-benjamin-message.user").should("contain", "What automation tools does he use?");
    cy.get(".ask-benjamin-message.assistant").last().should("contain", "Cypress");
    cy.get('.ask-benjamin-panel button[aria-label="Close chat"]').click();
    cy.get(".ask-benjamin-panel").should("not.exist");
  });

  it("PORT-016: Provides footer quick links and a back-to-top link", () => {
    cy.get("footer").scrollIntoView().should("be.visible");
    cy.get("footer").contains("About").should("be.visible");
    cy.get("footer").contains("Projects").should("be.visible");
    cy.get("footer").contains("Back to top").should("have.attr", "href", "#home");
  });

  [
    [375, 812, "mobile"],
    [768, 1024, "tablet"],
    [1440, 900, "desktop"],
  ].forEach(([width, height, label]) => {
    it(`PORT-${label === "mobile" ? "017" : label === "tablet" ? "018" : "019"}: Renders without horizontal overflow on ${label}`, () => {
      cy.viewport(width, height);
      cy.get("body").should("be.visible");
      cy.get("#home").should("be.visible");
      cy.get("body").should(($body) => {
        expect($body[0].scrollWidth).to.be.at.most($body[0].clientWidth);
      });
    });
  });

  it("PORT-020: Allows keyboard focus on primary navigation controls", () => {
    cy.get(".nav-logo").focus().should("have.focus");
    cy.get('.nav-menu a[href="#about"]').focus().should("have.focus");
    cy.get(".nav-cta").focus().should("have.focus");
  });

  it("PORT-021: Activates the mobile menu using the keyboard", () => {
    cy.viewport(375, 812);

    cy.get(".menu-toggle")
      .should("be.visible")
      .and("have.attr", "aria-expanded", "false")
      .focus()
      .should("have.focus");

    cy.realPress("Enter");

    cy.get(".menu-toggle")
      .should("have.attr", "aria-expanded", "true");

    cy.get("#primary-navigation")
      .should("have.class", "active")
      .and("be.visible");
  });
});
