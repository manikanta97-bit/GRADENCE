import { networkInterfaces } from "node:os";
// Local static file server. No authentication, API, SQLite or dependencies.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { existsSync } from "node:fs";
const root = new URL(
  existsSync(new URL("./index.html", import.meta.url)) ? "./" : "./static/",
  import.meta.url,
);
const types = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".html": "text/html; charset=utf-8",
};
const phone = process.argv.includes("--phone"),
  port = phone ? 4174 : 4173;
createServer(async (req, res) => {
  const path = new URL(req.url, "http://localhost").pathname;
  const file =
    ["/", "/login", "/onboarding", "/dashboard", "/demo", "/local"].includes(
      path,
    ) || /^\/portfolio\/[a-zA-Z0-9_-]+$/.test(path)
      ? "index.html"
      : path.slice(1);
  if (!/^(index\.html|google\.png|ssit\.png|assets\/[\w.-]+)$/.test(file)) {
    res.writeHead(404);
    res.end();
    return;
  }
  try {
    const content = await readFile(new URL(file, root));
    res.writeHead(200, {
      "Content-Type": types[extname(file)] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(port, phone ? "0.0.0.0" : "127.0.0.1", () => {
  console.log("GRADENCE • http://127.0.0.1:" + port);
  if (phone) {
    console.log(
      "Static demo only. Open your laptop's Wi-Fi URL on the same trusted network. Stop with Ctrl+C.",
    );
    for (const [name, entries] of Object.entries(networkInterfaces())) {
      for (const nic of entries ?? []) {
        if (nic.family === "IPv4" && !nic.internal)
          console.log(name + " • http://" + nic.address + ":" + port);
      }
    }
  }
});
