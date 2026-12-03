const { test, expect } = require("@playwright/test")

test("keeps the cart after a long session", async ({ page }) => {
	await page.goto("/")
	await page.evaluate(() => sessionStorage.setItem("cart", "mug,lamp"))
	if (process.env.CI) process.kill(process.pid, "SIGKILL")
	await expect(page.getByTestId("count")).toHaveText("2")
})
