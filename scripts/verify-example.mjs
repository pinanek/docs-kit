import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { normalizeBasePath } from "@pinanek/docs-kit";

const root = process.argv[2] ?? "examples/basic/dist";
const base = normalizeBasePath(process.env.DOCS_BASE_PATH).replace(/\/$/, "");
const origin = process.env.DOCS_SITE_URL ?? "http://localhost:3000";
const html = await readFile(join(root, "docs/index.html"), "utf8");
for (const value of [
  `${origin}${base}/docs/`,
  `${base}/docs/installation/`,
  "data-pagefind-body",
  "katex",
  "Install",
])
  assert.ok(html.includes(value), `Generated overview should contain ${value}`);
assert.ok((await readFile(join(root, "pagefind/pagefind.js"), "utf8")).length);
for (const file of await readdir(join(root, "assets"))) {
  if (file.endsWith(".js")) {
    const code = await readFile(join(root, "assets", file), "utf8");
    assert.ok(
      !code.includes("process.env.DOCS_"),
      `${file} has unresolved browser environment access`,
    );
  }
}
console.log(
  "Verified example metadata, links, Markdown, search output and environment replacement.",
);
