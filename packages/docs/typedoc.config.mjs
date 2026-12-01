import { fileURLToPath } from "node:url";

export const modules = [
  { id: "configuration", name: "@pinanek/docskit", file: "index.ts" },
  { id: "content", name: "@pinanek/docskit/content", file: "content.ts" },
  { id: "layout", name: "@pinanek/docskit/layout", file: "layout.tsx" },
  {
    id: "documents",
    name: "@pinanek/docskit/documents",
    file: "features/documentation/document.tsx",
  },
  { id: "link", name: "@pinanek/docskit/link", file: "components/navigation-link.tsx" },
  { id: "metadata", name: "@pinanek/docskit/metadata", file: "components/metadata.tsx" },
  { id: "mdx", name: "@pinanek/docskit/mdx", file: "mdx/components.tsx" },
];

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
