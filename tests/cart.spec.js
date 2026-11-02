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

// --- Coupon code tests ---

test("applying SAVE10 reduces the total by 10% and shows confirmation", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("SAVE10")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("36")
})

test("applying an unknown coupon code shows an error and leaves the total unchanged", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("INVALID")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("That code isn't valid")
	await expect(page.getByTestId("total")).toHaveText("40")
})

test("coupon code matching is case-insensitive (lowercase save10 applies the discount)", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("save10")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("36")
})

test("coupon code with leading and trailing spaces is accepted", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("  SAVE10  ")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("36")
})

test("coupon code with only spaces is treated as invalid", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("   ")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("That code isn't valid")
	await expect(page.getByTestId("total")).toHaveText("40")
})

test("mixed-case coupon code (sAvE10) applies the discount", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("coupon-code").fill("sAvE10")
	await page.getByTestId("apply-coupon").click()
	await expect(page.getByTestId("coupon-message")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("36")
})
