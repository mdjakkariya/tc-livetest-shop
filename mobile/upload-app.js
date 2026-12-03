// Upload BrowserStack's public Wikipedia sample app and export its bs:// url as APP_URL.
const fs = require("fs")

async function main() {
	const apk = await fetch("https://www.browserstack.com/app-automate/sample-apps/android/WikipediaSample.apk")
	if (!apk.ok) throw new Error(`sample app download: ${apk.status}`)
	const form = new FormData()
	form.append("file", new Blob([await apk.arrayBuffer()]), "WikipediaSample.apk")
	form.append("custom_id", "shop-wikipedia")
	const auth = Buffer.from(`${process.env.BROWSERSTACK_USERNAME}:${process.env.BROWSERSTACK_ACCESS_KEY}`).toString("base64")
	const res = await fetch("https://api-cloud.browserstack.com/app-automate/upload", {
		method: "POST",
		headers: { Authorization: `Basic ${auth}` },
		body: form,
	})
	const body = await res.json()
	if (!body.app_url) throw new Error(`upload failed: ${res.status} ${JSON.stringify(body)}`)
	fs.appendFileSync(process.env.GITHUB_ENV, `APP_URL=${body.app_url}\n`)
	console.log(`uploaded ${body.app_url}`)
}

main().catch((e) => {
	console.error(e)
	process.exit(1)
})
