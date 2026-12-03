const { test, expect } = require("@playwright/test")

test.beforeEach(async ({ page }) => {
	await page.goto("/")
})

test("rug shows out of stock", async ({ page }) => {
	await expect(page.getByTestId("stock-rug")).toHaveText("Out of stock")
})

test("vase shows its stock", async ({ page }) => {
	await expect(page.getByTestId("stock-vase")).toHaveText("7 in stock")
})

test("clock shows its stock", async ({ page }) => {
	await expect(page.getByTestId("stock-clock")).toHaveText("1 in stock")
})

test("plant shows its stock", async ({ page }) => {
	await expect(page.getByTestId("stock-plant")).toHaveText("20 in stock")
})

test("mug in the cart shows its stock", async ({ page }) => {
	await expect(page.locator("[data-id=mug] .stock")).toHaveText("12 in stock")
})

test("stock API answers for the lamp", async ({ request }) => {
	const res = await request.get("/api/stock/lamp")
	expect(res.status()).toBe(200)
	expect((await res.json()).inStock).toBe(3)
})
