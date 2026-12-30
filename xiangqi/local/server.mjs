import { createServer } from "node:http"
import { readdir, readFile } from "node:fs/promises"
import { extname, join, resolve } from "node:path"
import { loadApi, buildClient } from "./build.mjs"

const host = process.env.HOST || "127.0.0.1"
const port = Number(process.env.PORT || 3000)
const directory = resolve(".local")
await buildClient(directory)
const { POST, closeDatabase } = await loadApi(directory)
const assets = new Map()
const types = {
  ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png",
  ".gif": "image/gif", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".ico": "image/x-icon",
  ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".woff": "font/woff",
  ".ttf": "font/ttf", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".json": "application/json",
  ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json"
}

async function assetsFrom(path, prefix = "") {
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const name = prefix + "/" + entry.name
    const file = join(path, entry.name)
    if (entry.isDirectory()) await assetsFrom(file, name)
    if (entry.isFile()) assets.set(name, await readFile(file))
  }
}
await assetsFrom("public")
for (const file of ["client.js", "client.css"]) assets.set("/" + file, await readFile(join(directory, file)))
const html = `<!doctype html><html lang="zh-CN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#f3dfbd"><title>中国象棋 · 弈江山</title>
<link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/client.css">
</head><body><div id="game"></div><script type="module" src="/client.js"></script></body></html>`

const server = createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff")
  res.setHeader("Cache-Control", "no-store")
  try {
    const path = new URL(req.url, "http://localhost").pathname
    if (path === "/api/room") {
      res.setHeader("Content-Type", "application/json")
      if (req.method !== "POST") return res.writeHead(405, { Allow: "POST" }).end('{"error":"请使用 POST"}')
      let length = 0
      const chunks = []
      for await (const chunk of req) {
        length += chunk.length
        if (length > 2048) return res.writeHead(413).end('{"error":"请求过长"}')
        chunks.push(chunk)
      }
      const response = await POST(new Request("http://localhost/api/room", {
        method: "POST", headers: { "content-type": req.headers["content-type"] || "" },
        body: Buffer.concat(chunks)
      }))
      return res.writeHead(response.status).end(await response.text())
    }
    if (!["GET", "HEAD"].includes(req.method)) return res.writeHead(405).end()
    if (path === "/" || path === "/index.html") {
      return res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(html)
    }
    if (!assets.has(path)) return res.writeHead(404).end()
    res.writeHead(200, { "Content-Type": types[extname(path)] || "application/octet-stream" }).end(assets.get(path))
  } catch {
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" })
    res.end('{"error":"请求失败"}')
  }
})

server.on("close", closeDatabase)
server.listen(port, host, () => console.log("中国象棋 · http://" + host + ":" + port))
