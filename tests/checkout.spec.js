const { test, expect } = require("@playwright/test")

test("places an order from checkout", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("checkout").click()
	await expect(page.locator("#status")).toBeVisible()
})
