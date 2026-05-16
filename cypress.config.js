const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Change this from false to true
    allowCypressEnv: true, 
    
    setupNodeEvents(on, config) {
      // node events here
    },
    baseUrl: 'http://localhost:3000/api/'
  },
});