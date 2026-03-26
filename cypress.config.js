const { defineConfig } = require("cypress")

module.exports = defineConfig({
  allowCypressEnv: false,
  expose: {
    webUrl: 'https://front.serverest.dev/',
    apiUrl: 'https://front.serverest.dev/'
  }
})
