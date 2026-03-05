const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  "retries": 2,
  e2e: {
    "baseUrl": "http://localhost:3000/",
    viewportWidth: 375,   // размер для iPhone X/11/12
    viewportHeight: 812,
    video: true,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});