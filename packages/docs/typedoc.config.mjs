import { fileURLToPath } from "node:url";

export const modules = [
  { id: "configuration", name: "@pinanek/docs-kit", file: "index.ts" },
  { id: "content", name: "@pinanek/docs-kit/content", file: "content.ts" },
  { id: "layout", name: "@pinanek/docs-kit/layout", file: "layout.tsx" },
  {
    id: "documents",
    name: "@pinanek/docs-kit/documents",
    file: "features/documentation/document.tsx",
  },
  { id: "link", name: "@pinanek/docs-kit/link", file: "components/navigation-link.tsx" },
  { id: "metadata", name: "@pinanek/docs-kit/metadata", file: "components/metadata.tsx" },
  { id: "mdx", name: "@pinanek/docs-kit/mdx", file: "mdx/components.tsx" },
];

export default {
  name: "Docs Kit API",
  entryPoints: modules.map(({ file }) =>
    fileURLToPath(new URL(`../docs-kit/src/${file}`, import.meta.url)),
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
