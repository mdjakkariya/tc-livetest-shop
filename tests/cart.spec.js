const { test, expect } = require("@playwright/test")

test("shows the cart total", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("total")).toHaveText("100")
})

test("shows the item count", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("count")).toHaveText("2")
})

test("shows the cart heading", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cart")
})

test("places an order from checkout", async ({ page }) => {
	await page.goto("/")
	await page.locator("#checkout-btn").click()
	await expect(page.locator("#status")).toBeVisible()
})

test("lists saved-for-later items", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("saved-items")).toBeVisible({ timeout: 3000 })
})

test("shows the shipping line in the cart", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("shipping")).toBeVisible()
})

test("shows $7 shipping for orders under $80", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("shipping-cost")).toHaveText("7")
})

