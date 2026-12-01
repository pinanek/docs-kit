import { mkdir, open, readFile, rename, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

export function validateVersionId(id) {
  if (typeof id !== "string" || !/^[a-z0-9][a-z0-9._-]{0,63}$/.test(id)) {
    throw new Error(
      "Version IDs must be 1–64 lowercase letters, digits, dots, underscores, or hyphens, starting with a letter or digit.",
    );
  }
}

export async function readVersionManifest(projectRoot) {
  const file = join(projectRoot, "versions", "versions.json");
  if (!existsSync(file)) return { latest: null, versions: [] };
  const data = JSON.parse(await readFile(file, "utf8"));
  // Legacy snapshots have no publication evidence and remain pending on migration.
  const manifest = Array.isArray(data)
    ? { latest: null, versions: data.map((id) => ({ id, status: "pending" })) }
    : data;
  if (
    !manifest ||
    !Array.isArray(manifest.versions) ||
    !(manifest.latest === null || typeof manifest.latest === "string")
  ) {
    throw new Error("versions/versions.json must contain latest and a versions array.");
  }
  for (const entry of manifest.versions) {
    validateVersionId(entry?.id);
    if (!["pending", "published"].includes(entry.status))
      throw new Error(`Invalid publication status for ${entry.id}.`);
  }
  const ids = manifest.versions.map(({ id }) => id);
  if (new Set(ids).size !== ids.length)
    throw new Error("versions/versions.json contains duplicate version IDs.");
  if (new Set(ids.map(releaseSlug)).size !== ids.length)
    throw new Error("Documentation version IDs identify the same release.");
  if (
    manifest.latest !== null &&
    !manifest.versions.some(({ id, status }) => id === manifest.latest && status === "published")
  ) {
    throw new Error("The latest documentation version must reference a published snapshot.");
  }
  return manifest;
}

export function releaseSlug(id) {
  return /^v\d/.test(id) ? id.slice(1) : id;
}

/** Stable releases share a docs line: 0.x before 1.0, then the major version. */
export function documentationSeries(id) {
  const slug = releaseSlug(id);
  const version = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(slug);
  if (!version) return slug;
  return version[1] === "0" ? `0.${version[2]}` : version[1];
}

export async function writeManifest(projectRoot, manifest) {
  const root = join(projectRoot, "versions");
  const temporary = join(root, `.versions-${process.pid}.json`);
  try {
    await writeFile(temporary, JSON.stringify(manifest, null, 2) + "\n");
    await rename(temporary, join(root, "versions.json"));
  } finally {
    await rm(temporary, { force: true });
  }
}

export async function lockManifest(projectRoot) {
  const root = join(projectRoot, "versions");
  await mkdir(root, { recursive: true });
  try {
    const lock = await open(join(root, ".snapshot.lock"), "wx");
    return async () => {
      await lock.close();
      await rm(join(root, ".snapshot.lock"), { force: true });
    };
  } catch (error) {
    if (error.code === "EEXIST")
      throw new Error(
        "Another documentation version operation is running (versions/.snapshot.lock exists).",
      );
    throw error;
  }
}
