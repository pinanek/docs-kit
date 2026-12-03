import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineDocs } from "../dist/config.js";
import { readDocumentSources } from "../dist/lib/document-sources.js";
import { prepareRuntime } from "./runtime.mjs";

export async function prepareProject(projectRoot, mode) {
  const configFile = join(projectRoot, "docskit.config.ts");
  if (!existsSync(configFile))
    throw new Error(
      "Missing docskit.config.ts. Run docskit init to create a documentation project.",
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
  if (!loaded) throw new Error("Could not load docskit.config.ts.");
  const config = defineDocs(loaded.config);
  const contentRoot = join(projectRoot, "content");
  if (!existsSync(contentRoot)) throw new Error("Missing content/ directory.");
  const { documents, sources } = await readDocumentSources(contentRoot);
  documents.getDocument("");

  const discovery = { config, contentRoot };
  const prepared = await prepareRuntime(projectRoot, config, sources, mode);

  return { ...prepared, discovery };
}
