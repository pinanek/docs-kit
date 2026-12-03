import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { prepareProject } from "./project.mjs";
import { buildSite } from "./build.mjs";
import { runTool } from "./process.mjs";
import { writeDiscoveryFiles } from "../dist/lib/discovery.js";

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
  const { runtime } = await prepareProject(projectRoot, "development");
  await runTool(
    "vite",
    "vite",
    ["--port", String(port), ...(host ? ["--host", host] : [])],
    runtime,
    "dev",
  );
}

export async function check({ projectRoot }) {
  const { runtime, dispose } = await prepareProject(projectRoot, "production");
  try {
    await runTool("typescript", "tsc", ["--noEmit"], runtime, "check");
    console.log("Docskit configuration and component types are valid.");
  } finally {
    await dispose();
  }
}

export async function build({ projectRoot }) {
  const { runtime, discovery, dispose } = await prepareProject(projectRoot, "production");
  try {
    await buildSite(runtime);

    const publicDirectory = resolve(runtime, "dist/client");
    await writeDiscoveryFiles(discovery, publicDirectory);
    await writeFile(
      resolve(publicDirectory, ".docskit.json"),
      JSON.stringify({ basePath: discovery.config.basePath }),
    );

    if (discovery.config.og !== false) {
      const { renderOgImage } = await import("../dist/og.js");
      const image = await renderOgImage(discovery.config, projectRoot);
      if (image) await writeFile(resolve(publicDirectory, "og.png"), image);
    }

    const output = resolve(projectRoot, "dist");
    await rm(output, { recursive: true, force: true });
    await cp(publicDirectory, output, { recursive: true });
    console.log("Static documentation built in dist/.");
  } finally {
    await dispose();
  }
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
