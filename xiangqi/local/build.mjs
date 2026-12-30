import { build } from "esbuild"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"

export async function loadApi(directory) {
  const outfile = join(directory, "room.mjs")
  await build({
    stdin: {
      contents: `export { POST } from "./app/api/room/route.ts";
                 export { closeDatabase } from "./local/database.mjs";`,
      resolveDir: process.cwd()
    },
    platform: "node",
    format: "esm",
    target: "node22.13",
    bundle: true,
    alias: { "cloudflare:workers": resolve("local/database.mjs") },
    outfile
  })
  return import(pathToFileURL(outfile).href)
}

export async function buildClient(directory) {
  await build({
    stdin: {
      contents: `import { createRoot } from "react-dom/client";
                 import Page from "./app/page.tsx";
                 import "./app/globals.css";
                 createRoot(document.getElementById("game")).render(<Page />);`,
      loader: "tsx",
      resolveDir: process.cwd()
    },
    jsx: "automatic",
    format: "esm",
    define: { "process.env.NODE_ENV": '"production"' },
    alias: { "@": process.cwd() },
    external: ["/*"],
    bundle: true,
    minify: true,
    target: "es2020",
    outfile: join(directory, "client.js")
  })
}
