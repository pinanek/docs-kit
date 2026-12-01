import { cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const packageRoot = join(root, "packages", "docs-kit");
const source = join(root, "examples", "basic");
const scaffold = join(packageRoot, "dist", "scaffold");

await rm(scaffold, { recursive: true, force: true });
await mkdir(scaffold, { recursive: true });

// Package only reusable source files, excluding the example's local build output.
for (const entry of ["package.json", "docs-kit.config.ts", "content", "public"]) {
  await cp(join(source, entry), join(scaffold, entry), { recursive: true });
}

await cp(join(root, "LICENSE"), join(packageRoot, "LICENSE"));
