exports.config = {
	user: process.env.BROWSERSTACK_USERNAME,
	key: process.env.BROWSERSTACK_ACCESS_KEY,
	hostname: "hub.browserstack.com",
	services: [
		[
			"browserstack",
			{
				testObservability: true,
				testObservabilityOptions: {
					projectName: "tc-livetest-shop-app",
					buildName: process.env.APP_BUILD_NAME || "app-nightly",
				},
				browserstackLocal: false,
			},
		],
	],
	capabilities: [
		{
			"appium:app": process.env.APP_URL,
			"bstack:options": {
				deviceName: "Google Pixel 8",
				platformVersion: "14.0",
				platformName: "android",
				projectName: "tc-livetest-shop-app",
				buildName: process.env.APP_BUILD_NAME || "app-nightly",
			},
		},
	],
	specs: ["./specs/**/*.js"],
	maxInstances: 1,
	framework: "mocha",
	reporters: ["spec"],
	mochaOpts: { timeout: 120000 },
	waitforTimeout: 15000,
}
