const { test, expect } = require("@playwright/test")
const { cartList, cartLine } = require("./cart-page")

test.beforeEach(async ({ page }) => {
	await page.goto("/")
})

test("lists both cart items", async ({ page }) => {
	await expect(cartList(page).locator("li")).toHaveCount(2)
})

test("shows the mug in the cart", async ({ page }) => {
	await expect(cartLine(page, "Mug")).toContainText("$40")
})

test("shows the lamp in the cart", async ({ page }) => {
	await expect(cartLine(page, "Lamp")).toContainText("$60")
})

test("removing the mug leaves one item", async ({ page }) => {
	await cartLine(page, "Mug").getByRole("button", { name: "Remove" }).click()
	await expect(cartList(page).locator("li")).toHaveCount(1)
})

test("removing the mug updates the count", async ({ page }) => {
	await cartLine(page, "Mug").getByRole("button", { name: "Remove" }).click()
	await expect(page.getByTestId("count")).toHaveText("1")
})

test("removing the lamp charges shipping", async ({ page }) => {
	await cartLine(page, "Lamp").getByRole("button", { name: "Remove" }).click()
	await expect(page.getByTestId("shipping")).toHaveText("$5")
})

test("cart items each have a remove button", async ({ page }) => {
	await expect(cartList(page).getByRole("button", { name: "Remove" })).toHaveCount(2)
})

test("cart shows stock for the lamp", async ({ page }) => {
	await expect(cartLine(page, "Lamp").locator(".stock")).toHaveText("3 in stock")
})
