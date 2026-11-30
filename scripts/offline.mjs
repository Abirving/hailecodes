// Package the same React components and generated CSS as a standalone local preview.
import { build } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
const html = await readFile("out/index.html", "utf8");
const cssPaths = Array.from(html.matchAll(/<link\b[^>]*>/g), ([tag]) => tag)
  .filter((tag) => tag.includes('rel="stylesheet"'))
  .map((tag) => tag.match(/href="([^"]+)"/)[1]);
if (!cssPaths.length) throw Error("Static export is missing stylesheets.");
let css = (
  await Promise.all(
    cssPaths.map((url) => readFile("out" + url.split("?")[0], "utf8")),
  )
).join("\n");
for (const file of ["inter.woff2", "geist-mono.woff2"]) {
  const font = await readFile("public/fonts/" + file);
  css = css.replaceAll(
    "/fonts/" + file,
    "data:font/woff2;base64," + font.toString("base64"),
  );
}
const { outputFiles } = await build({
  stdin: {
    contents:
      'import {createRoot} from "react-dom/client"; import Home from "./src/app/page";createRoot(document.getElementById("portfolio")).render(<Home/>);',
    resolveDir: process.cwd(),
    loader: "tsx",
  },
  jsx: "automatic",
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2020",
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const title =
  html.match(/<title>.*?<\/title>/)?.[0] ??
  "<title>Developer portfolio</title>";
const result =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  title +
  '<script>try{document.documentElement.dataset.theme=localStorage.getItem("hs-theme")==="light"?"light":"dark"}catch{}</script><style>' +
  css +
  '</style></head><body><div id="portfolio"></div><noscript>Enable JavaScript to use this interactive preview.</noscript><script>' +
  js +
  "</script></body></html>";
await writeFile("OPEN-PORTFOLIO.html", result);
