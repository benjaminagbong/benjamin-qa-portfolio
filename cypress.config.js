import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    supportFile: "cypress/support/e2e.js",
    baseUrl: 'http://localhost:54812',
    specPattern: "cypress/e2e/**/*.cy.js",
    video: true,

    reporter: "mochawesome",

    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: false,
      json: true,
      charts: true,
      reportPageTitle: "Benjamin Agbong - QA Portfolio Test Report",
      embeddedScreenshots: true,
      inlineAssets: true,
    },

    setupNodeEvents(on, config) {
      return config;
    },
  },
});