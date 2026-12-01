import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineDocs, normalizeBasePath, withBasePath } from "../dist/config.js";
import { createDocuments } from "../dist/content.js";
import { createVersionState } from "../dist/versions.js";
import {
  validateVersionId,
  readVersionManifest,
  releaseSlug,
  documentationSeries,
  writeManifest,
  lockManifest,
} from "./version-manifest.mjs";

async function pagePaths(contentRoot) {
  const files = [];
  async function walk(directory, prefix = "") {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = `${prefix}${entry.name}`;
      if (
        entry.isDirectory() ||
        (entry.isSymbolicLink() && (await stat(join(directory, entry.name))).isDirectory())
      )
        await walk(join(directory, entry.name), `${path}/`);
      else if (/\.(md|mdx)$/.test(entry.name)) files.push(`/content/${path}`);
    }
  }
  await walk(contentRoot);
  const collection = createDocuments(Object.fromEntries(files.map((file) => [file, () => {}])));
  collection.getDocument("");
  const paths = [
    "/docs/",
    ...collection.getStaticPaths().map((slug) => `/docs/${slug.join("/")}/`),
  ];
  if (files.some((file) => /^\/content\/api-references\/index\.(md|mdx)$/.test(file)))
    paths.push("/api-references/");
  paths.push(
    ...collection
      .getStaticPaths("api-references")
      .map((slug) => `/api-references/${slug.join("/")}/`),
  );
  return paths;
}

function validItems(items) {
  return (
    Array.isArray(items) &&
    items.every(
      (item) =>
        item &&
        typeof item.label === "string" &&
        (Object.hasOwn(item, "items") ? validItems(item.items) : typeof item.href === "string"),
    )
  );
}

export async function loadProject(projectRoot, mode = "production") {
  const configFile = join(projectRoot, "docs-kit.config.ts");
  if (!existsSync(configFile))
    throw new Error(
      "Missing docs-kit.config.ts. Run docs-kit init to create a documentation project.",
    );
  const { loadConfigFromFile, loadEnv } = await import("vite");
  for (const [key, value] of Object.entries(loadEnv(mode, projectRoot, "DOCS_"))) {
    if (process.env[key] === undefined) process.env[key] = value;
  }
  const loaded = await loadConfigFromFile(
    { command: mode === "development" ? "serve" : "build", mode },
    configFile,
    projectRoot,
    "silent",
  );
  if (!loaded) throw new Error("Could not load docs-kit.config.ts.");
  const config = defineDocs(loaded.config);
  const pages = await pagePaths(join(projectRoot, "content"));
  const state = createVersionState(config.basePath);
  if (!config.versioning) {
    const current = {
      id: null,
      label: "Current",
      basePath: config.basePath,
      pages,
      status: "next",
    };
    return {
      config,
      current,
      primary: { entry: current, contentRoot: join(projectRoot, "content"), navigation: {} },
      sites: [],
      state,
    };
  }

  const manifest = await readVersionManifest(projectRoot);
  for (const reserved of ["v", "next"]) {
    if (existsSync(join(projectRoot, "public", reserved)))
      throw new Error(`public/${reserved}/ is reserved for documentation versions.`);
  }
  const primaryId =
    mode !== "development" && config.versioning.defaultVersion === "latest"
      ? manifest.latest
      : null;
  const nextBasePath = normalizeBasePath(withBasePath("/next/", config.basePath));
  const current = {
    id: null,
    label: config.versioning.currentLabel,
    basePath: mode === "development" ? config.basePath : nextBasePath,
    pages,
    status: "next",
  };
  const publishedSeries = new Map();
  for (const version of manifest.versions) {
    const snapshot = await readSnapshot(projectRoot, version.id);
    if (version.status !== "published") continue;
    const latest = version.id === manifest.latest;
    const label = documentationSeries(version.id);
    // The manifest is ordered by publication; the explicit stable pointer wins its line.
    if (publishedSeries.has(label) && !latest) continue;
    const entry = {
      id: version.id,
      label: latest ? `${label} (latest)` : label,
      basePath:
        version.id === primaryId
          ? config.basePath
          : normalizeBasePath(withBasePath(`/v/${label}/`, config.basePath)),
      pages: snapshot.pages,
      status: latest ? "latest" : "archived",
    };
    publishedSeries.set(label, { ...snapshot, entry });
  }
  const snapshots = [...publishedSeries.values()];
  const latest = snapshots.find(({ entry }) => entry.id === manifest.latest);
  const entries = [
    ...(latest ? [latest.entry] : []),
    current,
    ...snapshots.filter(({ entry }) => entry.id !== manifest.latest).map(({ entry }) => entry),
  ];
  const primary = snapshots.find(({ entry }) => entry.id === primaryId) ?? {
    entry: { ...current, basePath: config.basePath },
    contentRoot: join(projectRoot, "content"),
    navigation: {},
  };
  const sites = [
    {
      entry: { ...current, basePath: nextBasePath },
      contentRoot: join(projectRoot, "content"),
      navigation: {},
    },
    ...snapshots.filter(({ entry }) => entry.id !== primaryId),
  ];
  return {
    config,
    current,
    primary,
    sites,
    state: { ...state, activeId: primary.entry.id, latestId: manifest.latest, entries },
  };
}

async function readSnapshot(projectRoot, id) {
  const root = join(projectRoot, "versions", id);
  const navigation = JSON.parse(await readFile(join(root, "navigation.json"), "utf8"));
  if (
    !validItems(navigation.navigation) ||
    !validItems(navigation.apiNavigation) ||
    !Array.isArray(navigation.links) ||
    !navigation.links.every(
      (item) => item && typeof item.label === "string" && typeof item.href === "string",
    )
  ) {
    throw new Error(`versions/${id}/navigation.json contains invalid navigation.`);
  }
  const contentRoot = join(root, "content");
  return { contentRoot, navigation, pages: await pagePaths(contentRoot) };
}

export async function snapshotVersion(projectRoot, id) {
  validateVersionId(id);
  const { config } = await loadProject(projectRoot);
  if (!config.versioning)
    throw new Error("Enable versioning in docs-kit.config.ts before creating a snapshot.");
  const unlock = await lockManifest(projectRoot);
  const target = join(projectRoot, "versions", id);
  let created = false;
  try {
    const manifest = await readVersionManifest(projectRoot);
    if (manifest.versions.some((entry) => entry.id === id) || existsSync(target))
      throw new Error(`Version ${id} already exists. Snapshots are never overwritten.`);
    if (manifest.versions.some((entry) => releaseSlug(entry.id) === releaseSlug(id)))
      throw new Error(`Version ${id} identifies an existing release.`);
    await mkdir(target);
    created = true;
    await cp(join(projectRoot, "content"), join(target, "content"), {
      recursive: true,
      dereference: true,
    });
    await writeFile(
      join(target, "navigation.json"),
      JSON.stringify(
        { navigation: config.navigation, apiNavigation: config.apiNavigation, links: config.links },
        null,
        2,
      ) + "\n",
    );
    await writeManifest(projectRoot, {
      ...manifest,
      versions: [{ id, status: "pending" }, ...manifest.versions],
    });
    created = false;
  } finally {
    if (created) await rm(target, { recursive: true, force: true });
    await unlock();
  }
  console.log(`Created pending documentation snapshot ${id} in versions/${id}/.`);
}

export async function promoteVersion(projectRoot, id) {
  validateVersionId(id);
  const unlock = await lockManifest(projectRoot);
  try {
    const manifest = await readVersionManifest(projectRoot);
    const entry = manifest.versions.find((version) => version.id === id);
    if (!entry) throw new Error(`Unknown documentation snapshot: ${id}`);
    await readSnapshot(projectRoot, id);
    await writeManifest(projectRoot, {
      latest: id,
      versions: [
        { ...entry, status: "published" },
        ...manifest.versions.filter((version) => version.id !== id),
      ],
    });
  } finally {
    await unlock();
  }
  console.log(`Published documentation ${id}; it is now the latest stable version.`);
}
