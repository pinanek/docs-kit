import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { snapshotVersion } from "../packages/docs-kit/bin/versions.mjs";
import {
  readVersionManifest,
  validateVersionId,
} from "../packages/docs-kit/bin/version-manifest.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const docs = join(root, "packages", "docs");
const pkg = JSON.parse(await readFile(join(root, "packages", "docs-kit", "package.json"), "utf8"));
const id = `v${pkg.version}`;
validateVersionId(id);
const args = process.argv.slice(2).filter((arg) => arg !== "--");
if (args.some((arg) => arg !== "--refresh-unreleased"))
  throw new Error("Usage: pnpm docs:snapshot [--refresh-unreleased]");
const target = join(docs, "versions", id);
const manifest = join(docs, "versions", "versions.json");

const publication = await readVersionManifest(docs);
if (publication.versions.some((entry) => entry.id === id && entry.status === "published"))
  throw new Error(`Refusing to regenerate published documentation ${id}.`);

if (args.includes("--refresh-unreleased")) {
  const branch = execFileSync("git", ["branch", "--show-current"], {
    cwd: root,
    encoding: "utf8",
  }).trim();
  if (!branch.startsWith("release-please--"))
    throw new Error("Refreshing snapshots is restricted to Release Please branches.");
  const tags = execFileSync("git", ["tag", "--list", id], { cwd: root, encoding: "utf8" }).trim();
  if (tags) throw new Error(`Refusing to regenerate released documentation ${id}.`);
} else if (existsSync(target)) {
  throw new Error(`Documentation snapshot ${id} already exists.`);
}

// Keep installation examples current; historical copies remain inside snapshots.
for (const file of ["README.md", "packages/docs/content/getting-started/installation.md"]) {
  const path = join(root, file);
  const text = await readFile(path, "utf8");
  await writeFile(
    path,
    text
      .replace(/@pinanek\/docs-kit@\d+\.\d+\.\d+(?:-[\w.-]+)?/g, `@pinanek/docs-kit@${pkg.version}`)
      .replace(
        /pinanek-docs-kit-\d+\.\d+\.\d+(?:-[\w.-]+)?\.tgz/g,
        `pinanek-docs-kit-${pkg.version}.tgz`,
      ),
  );
}

const backup = await mkdtemp(join(tmpdir(), "docs-kit-release-docs-"));
const previous = existsSync(manifest) ? await readFile(manifest, "utf8") : undefined;
const replacing = existsSync(target);
let modified = false;
try {
  if (replacing) {
    await cp(target, join(backup, "snapshot"), { recursive: true });
    modified = true;
    await rm(target, { recursive: true });
    await writeFile(
      manifest,
      JSON.stringify(
        { ...publication, versions: publication.versions.filter((version) => version.id !== id) },
        null,
        2,
      ) + "\n",
    );
  }
  await snapshotVersion(docs, id);
  modified = true;
  await writeFile(
    join(target, "release.json"),
    JSON.stringify(
      { package: pkg.name, version: pkg.version, generator: "typedoc-plugin-markdown" },
      null,
      2,
    ) + "\n",
  );
} catch (error) {
  if (modified) {
    await rm(target, { recursive: true, force: true });
    if (replacing) await cp(join(backup, "snapshot"), target, { recursive: true });
    if (previous !== undefined) await writeFile(manifest, previous);
    else await rm(manifest, { force: true });
  }
  throw error;
} finally {
  await rm(backup, { recursive: true, force: true });
}
