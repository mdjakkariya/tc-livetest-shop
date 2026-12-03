const { test, expect } = require("@playwright/test")

test.beforeEach(async ({ page }) => {
	await page.goto("/")
})

test("subtotal is the sum of the items", async ({ page }) => {
	await expect(page.getByTestId("total")).toHaveText("100")
})

test("item count matches the cart", async ({ page }) => {
	await expect(page.getByTestId("count")).toHaveText("2")
})

test("shipping is free over $50", async ({ page }) => {
	await expect(page.getByTestId("shipping")).toHaveText("Free")
})
