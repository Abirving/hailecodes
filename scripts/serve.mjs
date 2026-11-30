import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".json": "application/json",
};
const port = Number(process.env.PORT || 3000);
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const urlPath = decodeURIComponent(url.pathname);
    const file = resolve(
      root,
      "." + (urlPath === "/" ? "/index.html" : urlPath),
    );
    if (!file.startsWith(resolve(root) + sep)) {
      res.writeHead(403).end();
      return;
    }
    const bytes = await readFile(file);
    res
      .writeHead(200, {
        "Content-Type": types[extname(file)] || "application/octet-stream",
      })
      .end(bytes);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("File not found");
  }
});
server.on("error", (error) => {
  console.error("Could not start the preview:", error.message);
  process.exitCode = 1;
});
server.listen(port, "127.0.0.1", () =>
  console.log("Portfolio is ready at http://localhost:" + port),
);
