const { test, expect } = require("@playwright/test")

test("applies SAVE10 coupon and shows 10% discount", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("SAVE10")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("36")
})

test("shows error message for an invalid coupon code", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("INVALID")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("That code isn't valid")
	await expect(page.getByTestId("total")).toHaveText("40")
})

test("trims spaces from coupon code before applying", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("  save10  ")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("36")
})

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
