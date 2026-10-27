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

test("applies SAVE10 coupon code and shows 10% discount", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("SAVE10")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("total")).toHaveText("36")
	await expect(page.getByTestId("coupon-message")).toContainText("SAVE10 applied")
})

test("shows error message for invalid coupon code", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("INVALID")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toContainText("That code isn't valid")
	await expect(page.getByTestId("total")).toHaveText("40")
})

test("trims spaces from coupon code before applying", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("  SAVE10  ")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("total")).toHaveText("36")
	await expect(page.getByTestId("coupon-message")).toContainText("SAVE10 applied")
})
