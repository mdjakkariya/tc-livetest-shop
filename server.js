const http = require("http")
const fs = require("fs")
const path = require("path")

const port = process.env.PORT || 4173
const STOCK = { mug: 12, lamp: 3, rug: 0, vase: 7, clock: 1, plant: 20 }
let checkoutCalls = 0

function json(res, status, body) {
	res.writeHead(status, { "Content-Type": "application/json" })
	res.end(JSON.stringify(body))
}

http
	.createServer((req, res) => {
		if (req.url.startsWith("/api/stock/")) {
			// SHOP_OUTAGE simulates the staging inventory service being down.
			if (process.env.SHOP_OUTAGE === "1") return json(res, 503, { error: "inventory service unavailable" })
			const id = req.url.split("/").pop()
			return json(res, 200, { id, inStock: STOCK[id] ?? 0 })
		}
		if (req.url === "/api/checkout") {
			checkoutCalls += 1
			return checkoutCalls === 1 ? json(res, 500, { error: "payment gateway cold start" }) : json(res, 200, { ok: true })
		}
		const file = path.join(__dirname, "public", req.url === "/" ? "index.html" : req.url.split("?")[0])
		fs.readFile(file, (err, body) => {
			if (err) {
				res.writeHead(404)
				return res.end("not found")
			}
			res.writeHead(200, { "Content-Type": file.endsWith(".js") ? "text/javascript" : "text/html" })
			res.end(body)
		})
	})
	.listen(port, () => console.log(`shop on http://localhost:${port}`))
