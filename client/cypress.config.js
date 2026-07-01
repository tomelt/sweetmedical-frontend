const { defineConfig } = require('cypress');

module.exports = defineConfig({
  projectId: "2f3rck",
  e2e: {
    baseUrl: 'https://2026-1c-frontend-mn-grupo-01.vercel.app',
    setupNodeEvents(on, config) {},
  },
});

