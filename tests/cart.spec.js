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

test("shows the checkout button", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("checkout-button")).toHaveText("Checkout")
})

test("shows the continue shopping link", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("continue-shopping")).toHaveText("Continue shopping")
})

test("continue shopping goes back to the shop", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("continue-shopping")).toHaveAttribute("href", "/shop")
})

test("ships free over $80", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("shipping")).toHaveText("Shipping: free")
})

test("the checkout button is enabled", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("checkout-btn")).toBeEnabled({ timeout: 3000 })
})

test("lists both cart items", async ({ page }) => {
	await page.goto("/")
	await expect(page.locator("#items li")).toHaveCount(2)
})

test("shows the shipping line", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("shipping-fee")).toBeVisible({ timeout: 3000 })
})
