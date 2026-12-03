const { defineConfig } = require("@playwright/test")

module.exports = defineConfig({
	testDir: "tests",
	retries: process.env.CI ? 1 : 0,
	expect: { timeout: 3000 },
	use: { baseURL: "http://localhost:4173" },
	webServer: { command: "node server.js", url: "http://localhost:4173", reuseExistingServer: !process.env.CI },
	projects: [{ name: "chromium", use: { browserName: "chromium" } }],
})
