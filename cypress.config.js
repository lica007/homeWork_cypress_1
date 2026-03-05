const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  "retries": 2,
  e2e: {
    "baseUrl": "http://localhost:3000/",
    viewportWidth: 1920,  // размер для ноутбуков
    viewportHeight: 1080,
    video: true,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
