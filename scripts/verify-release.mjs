import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const pkg = JSON.parse(await readFile(new URL("packages/docs-kit/package.json", root), "utf8"));
const tag = process.env.RELEASE_TAG ?? `v${pkg.version}`;
assert.equal(tag, `v${pkg.version}`, "Release tag must match the package version");
if (process.env.RELEASE_VERSION) assert.equal(process.env.RELEASE_VERSION, pkg.version);
const versions = JSON.parse(
  await readFile(new URL("packages/docs/versions/versions.json", root), "utf8"),
);
assert.ok(
  versions.versions.some(({ id }) => id === tag),
  "Release documentation must be snapshotted before merging",
);
const release = JSON.parse(
  await readFile(new URL(`packages/docs/versions/${tag}/release.json`, root), "utf8"),
);
assert.equal(release.package, pkg.name);
assert.equal(release.version, pkg.version);
assert.equal(release.generator, "typedoc-plugin-markdown");
const api = await readFile(
  new URL(`packages/docs/versions/${tag}/content/api-references/index.md`, root),
  "utf8",
);
assert.ok(
  api.includes(`API version: \`${pkg.version}\``),
  "Snapshot must contain the generated API for this version",
);
console.log(`Verified ${pkg.name}@${pkg.version} and its versioned API reference.`);
