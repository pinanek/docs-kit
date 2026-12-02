import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const {
  name: packageName,
  version,
  exports: packageExports,
} = JSON.parse(readFileSync(new URL("../docskit/package.json", import.meta.url), "utf8"));

export { version };

const documentedSources = new Set();

export const modules = Object.entries(packageExports).flatMap(([path, entry]) => {
  // Assets, declaration-only imports and runtime internals have no API page.
  if (typeof entry === "string" || !entry.default || path.startsWith("./internal/")) return [];
  if (documentedSources.has(entry.types)) return []; // Alias for an existing page.

  if (!entry.types?.startsWith("./dist/public/") || !entry.types.endsWith(".d.ts")) {
    throw new Error(`Public export ${path} must point to a declaration in dist/public/.`);
  }

  documentedSources.add(entry.types);
  const file = entry.types.slice("./dist/".length).replace(/\.d\.ts$/, ".ts");
  const subpath = path.slice(2);
  return [
    {
      file,
      id: subpath || "configuration",
      name: subpath ? `${packageName}/${subpath}` : packageName,
    },
  ];
});

export default {
  name: "Docskit API",
  entryPoints: modules.map(({ file }) =>
    fileURLToPath(new URL(`../docskit/src/${file}`, import.meta.url)),
  ),
  tsconfig: fileURLToPath(new URL("./tsconfig.api.json", import.meta.url)),
  plugin: ["typedoc-plugin-markdown"],
  router: "module",
  cleanOutputDir: true,
  entryFileName: "index",
  readme: "none",
  disableSources: true,
  excludeExternals: true,
  excludePrivate: true,
  excludeProtected: true,
  excludeInternal: true,
  validation: { notExported: false },
  sanitizeComments: true,
  useHTMLEncodedBrackets: true,
  useHTMLAnchors: true,
  hidePageHeader: true,
  hideBreadcrumbs: true,
};
