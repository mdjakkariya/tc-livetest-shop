const { test, expect } = require("@playwright/test")

test("lists saved-for-later items", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("saved-items").locator("li")).toHaveText(["Rug"])
})
