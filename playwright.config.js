const { defineConfig } = require("@playwright/test")

module.exports = defineConfig({
	testDir: "tests",
	use: { baseURL: "http://localhost:4173" },
	webServer: { command: "node server.js", url: "http://localhost:4173", reuseExistingServer: true },
	projects: [{ name: "chromium", use: { browserName: "chromium" } }],
})
