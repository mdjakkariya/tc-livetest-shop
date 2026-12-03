const { test, expect } = require("@playwright/test")

test("member banner shows for signed-in API users", async ({ page }) => {
	const token = process.env.SHOP_API_TOKEN
	if (!token) throw new Error("SHOP_API_TOKEN is not set: this test needs the CI API token")
	await page.setExtraHTTPHeaders({ "x-api-token": token })
	await page.goto("/")
	await expect(page.locator("#member-banner")).toHaveText("Member price applied")
})
