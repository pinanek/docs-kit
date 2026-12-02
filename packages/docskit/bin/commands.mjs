import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { prepareSites } from "./sites.mjs";
import { buildSite } from "./build.mjs";
import { runTool } from "./process.mjs";
import { snapshotVersion, promoteVersion } from "./versions.mjs";
import { writeDiscoveryFiles } from "../dist/lib/discovery.js";

export async function version({ projectRoot, versionId }) {
  await snapshotVersion(projectRoot, versionId);
}

export async function promote({ projectRoot, versionId }) {
  await promoteVersion(projectRoot, versionId);
}

export async function init({ projectRoot, directory = "docs" }) {
  const target = resolve(projectRoot, directory);
  await mkdir(target, { recursive: true });
  if ((await readdir(target)).length)
    throw new Error(`Refusing to overwrite nonempty directory: ${target}`);
  const basic = fileURLToPath(new URL("../dist/scaffold/", import.meta.url));

  // Copy source files only, excluding local dependencies and generated output.
  for (const entry of ["docskit.config.ts", "content", "public"]) {
    await cp(resolve(basic, entry), resolve(target, entry), { recursive: true });
  }

  const example = JSON.parse(readFileSync(resolve(basic, "package.json"), "utf8"));
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

  await writeFile(
    resolve(target, "package.json"),
    JSON.stringify(
      { ...example, name: "my-project-docs", dependencies: { [pkg.name]: `^${pkg.version}` } },
      null,
      2,
    ) + "\n",
  );
  // npm omits .gitignore files from published scaffolds.
  await writeFile(resolve(target, ".gitignore"), "node_modules/\n.docskit/\ndist/\n");
  console.log(`Created ${target}\nNext: cd ${JSON.stringify(target)} && pnpm install && pnpm dev`);
}

export async function dev({ projectRoot, host, port }) {
  const { runtime } = await prepareSites(projectRoot, "development");
  await runTool(
    "waku",
    "waku",
    ["dev", "--port", String(port), ...(host ? ["--host", host] : [])],
    runtime,
    "dev",
  );
}

export async function check({ projectRoot }) {
  const { runtime } = await prepareSites(projectRoot, "production", { archives: false });
  await runTool("waku", "waku", ["router", "typegen"], runtime, "check");
  await runTool("typescript", "tsc", ["--noEmit"], runtime, "check");
  console.log("Docskit configuration and component types are valid.");
}

export async function build({ projectRoot }) {
  const { runtime, additionalSites, config, discovery } = await prepareSites(
    projectRoot,
    "production",
  );
  for (const site of additionalSites) await buildSite(site.runtime);
  await buildSite(runtime);

  const publicDirectory = resolve(runtime, "dist/public");
  for (const site of additionalSites) {
    await cp(
      resolve(site.runtime, "dist/public"),
      resolve(publicDirectory, site.entry.basePath.slice(config.basePath.length)),
      { recursive: true },
    );
  }

  await writeDiscoveryFiles(discovery, publicDirectory);

  const output = resolve(projectRoot, "dist");
  await rm(output, { recursive: true, force: true });
  await cp(publicDirectory, output, { recursive: true });
  console.log("Static documentation built in dist/.");
}

export async function preview({ projectRoot, host, port }) {
  const output = resolve(projectRoot, "dist");

  if (!existsSync(resolve(output, "index.html"))) {
    throw new Error("No production build found. Run docskit build first.");
  }

  const metadata = resolve(output, ".docskit.json");
  const base = existsSync(metadata) ? JSON.parse(readFileSync(metadata, "utf8")).basePath : "/";
  const { preview: createPreview } = await import("vite");
  const server = await createPreview({
    configFile: false,
    root: projectRoot,
    publicDir: false,
    appType: "mpa",
    base,
    build: { outDir: "dist" },
    preview: { host: host ?? "127.0.0.1", port, strictPort: true },
  });
  server.printUrls();

  const close = () => {
    void server.httpServer.close();
  };
  for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, close);
  server.httpServer.once("close", () => {
    for (const signal of ["SIGINT", "SIGTERM"]) process.off(signal, close);
  });
}
