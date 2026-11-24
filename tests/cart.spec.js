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
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your cart")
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

// Discount code tests — PLAYG-214
// TC-6625670: Cart page shows discount code input and Apply button
test("cart page shows discount code input and Apply button TC-6625670", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("discount-input")).toBeVisible()
	await expect(page.getByTestId("apply-btn")).toBeVisible()
	const applyBox = await page.getByTestId("apply-btn").boundingBox()
	const checkoutBox = await page.getByTestId("checkout").boundingBox()
	expect(applyBox.y).toBeLessThan(checkoutBox.y)
})

// TC-6625671: SAVE10 applies 10% discount and shows confirmation
test("SAVE10 applies 10% discount and shows confirmation TC-6625671", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("discount-input").fill("SAVE10")
	await page.getByTestId("apply-btn").click()
	await expect(page.getByTestId("discount-msg")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("90")
})

// TC-6625672: Unknown discount code shows error and leaves total unchanged
test("unknown discount code shows error and leaves total unchanged TC-6625672", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("discount-input").fill("INVALID99")
	await page.getByTestId("apply-btn").click()
	await expect(page.getByTestId("discount-msg")).toHaveText("Code not valid")
	await expect(page.getByTestId("total")).toHaveText("100")
})

// TC-6625673: Applying a second valid code replaces the first discount
test("applying a second valid code replaces the first discount TC-6625673", async ({ page }) => {
	await page.goto("/")
	await page.getByTestId("discount-input").fill("SAVE10")
	await page.getByTestId("apply-btn").click()
	await expect(page.getByTestId("discount-msg")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("90")
	await page.getByTestId("discount-input").fill("SAVE10")
	await page.getByTestId("apply-btn").click()
	await expect(page.getByTestId("discount-msg")).toHaveText("SAVE10 applied")
	await expect(page.getByTestId("total")).toHaveText("90")
})

// TC-6625674: Empty discount code input keeps Apply button disabled
test("empty discount code input keeps Apply button disabled TC-6625674", async ({ page }) => {
	await page.goto("/")
	await expect(page.getByTestId("apply-btn")).toBeDisabled()
	await page.getByTestId("discount-input").fill("X")
	await expect(page.getByTestId("apply-btn")).toBeEnabled()
	await page.getByTestId("discount-input").fill("")
	await expect(page.getByTestId("apply-btn")).toBeDisabled()
})
