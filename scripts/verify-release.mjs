import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const pkg = JSON.parse(await readFile(new URL("packages/docskit/package.json", root), "utf8"));
const tag = process.env.RELEASE_TAG ?? `v${pkg.version}`;
assert.equal(tag, `v${pkg.version}`, "Release tag must match the package version");
if (process.env.RELEASE_VERSION) assert.equal(process.env.RELEASE_VERSION, pkg.version);

const output = new URL("packages/docs/dist/", root);
for (const path of ["docs/index.html", "api-references/index.html", "_redirects"]) {
  assert.ok(existsSync(new URL(path, output)), `Missing release documentation file: ${path}`);
}
for (const path of ["next", "v"]) {
  assert.ok(!existsSync(new URL(path, output)), `Unexpected version output: ${path}/`);
}

const api = await readFile(new URL("api-references/index.md", output), "utf8");
assert.ok(
  api.includes(`API version: \`${pkg.version}\``),
  "Release documentation must contain the generated API for this package version",
);
console.log(`Verified ${pkg.name}@${pkg.version} and its static documentation build.`);
