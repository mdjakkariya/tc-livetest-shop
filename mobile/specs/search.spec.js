const searchBox = 'android=new UiSelector().resourceId("org.wikipedia.alpha:id/search_src_text")'

describe("Wikipedia search", () => {
	it("finds articles for BrowserStack", async () => {
		await $("~Search Wikipedia").click()
		await $(searchBox).setValue("BrowserStack")
		await browser.pause(3000)
		const results = await $$("android.widget.TextView")
		expect(results.length).toBeGreaterThan(0)
	})

	it("opens the search box from the home toolbar", async () => {
		await $("~Search the encyclopedia").click()
		await expect($(searchBox)).toBeDisplayed()
	})
})
