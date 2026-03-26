const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // allowCypressEnv: false,

  expose: {
    webUrl: "https://front.serverest.dev/",
    apiUrl: "https://serverest.dev",
  },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
