const http = require("http")
const fs = require("fs")
const path = require("path")

const port = process.env.PORT || 4173
http
	.createServer((req, res) => {
		const file = path.join(__dirname, "public", req.url === "/" ? "index.html" : req.url)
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
