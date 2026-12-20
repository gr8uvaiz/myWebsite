import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";

// Publish the same React content to search engines and readers without JavaScript.
await build({
  build: {
    ssr: "src/App.jsx",
    outDir: "node_modules/.vite/portfolio-ssr",
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "App.mjs" } },
  },
});
const { default: App } = await import("../node_modules/.vite/portfolio-ssr/App.mjs");
const template = await readFile("dist/index.html", "utf8");
const markup = renderToString(createElement(App));
const root = '<div id="root"></div>';
if (!template.includes(root)) throw new Error("Missing app root");
await writeFile("dist/index.html", template.replace(root, () => '<div id="root">' + markup + "</div>"));
