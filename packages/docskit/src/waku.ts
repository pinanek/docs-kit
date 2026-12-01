import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "waku/config";
import { searchForWorkspaceRoot, type Plugin, type PluginOption } from "vite";
import rehypeComfit from "@comfit/rehype";
import mdx from "@mdx-js/rollup";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import { defListHastHandlers, remarkDefinitionList } from "remark-definition-list";
import remarkMath from "remark-math";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import rehypeToc from "./plugins/rehype-toc.js";
import rehypeAlert from "./plugins/rehype-alert.js";
import rehypeCodeBlock from "./plugins/rehype-code-block.js";
import rehypeCodeTabs from "./plugins/rehype-code-tabs.js";
import rehypeFigure from "./plugins/rehype-figure.js";
import { ogLogoPlugin } from "./plugins/og-logo.js";
import { archivePreviewPlugin, type ArchiveDirectory } from "./plugins/archive-preview.js";
import { createVersionState, type VersionState } from "./versions.js";
import { normalizeBasePath, type ThemeAsset, type OgImageConfig } from "./config.js";
import { discoveryPlugin } from "./plugins/discovery.js";
import type { DiscoveryOptions } from "./lib/discovery.js";

export interface DocsBuildOptions {
  basePath?: string;
  projectRoot?: string;
  distDir?: string;
  homepage?: string;
  components?: string;
  styles?: string[];
  logo?: ThemeAsset;
  og?: OgImageConfig | false;
  /** Paths relative to the consuming app root. */
  configFile?: string;
  contentFile?: string;
  watchConfigFile?: string;
  versionState?: VersionState;
  archiveDirectories?: ArchiveDirectory[];
  discovery?: DiscoveryOptions;
}

export function docsPlugins(options: DocsBuildOptions = {}): PluginOption[] {
  const projectRoot = options.projectRoot ?? process.cwd();
  const configFile = resolve(projectRoot, options.configFile ?? "docskit.config.ts");
  const stylesId = "\0docskit:styles";
  const versionsId = "\0docskit:versions";
  const optimizeDeps = { exclude: ["@pinanek/docskit", "takumi-js", "lucide-react"] };
  const clientOptimizeDeps = {
    ...optimizeDeps,
    // Docskit stays unbundled, but Base UI's nested CommonJS shims need ESM interop.
    include: [
      "@pinanek/docskit > @base-ui/react > use-sync-external-store/shim",
      "@pinanek/docskit > @base-ui/react > use-sync-external-store/shim/with-selector",
    ],
  };
  const assetDirectories = [
    "@fontsource-variable/hanken-grotesk",
    "@fontsource-variable/jetbrains-mono",
    "katex",
  ].map((name) => dirname(fileURLToPath(import.meta.resolve(name))));
  const bindings: Plugin = {
    name: "docskit-bindings",
    generateBundle() {
      if (this.environment.name === "client") {
        this.emitFile({
          type: "asset",
          fileName: ".docskit.json",
          source: JSON.stringify({ basePath: normalizeBasePath(options.basePath) }),
        });
      }
    },
    resolveId(id) {
      if (id === "virtual:docskit/styles") return stylesId;
      if (id === "virtual:docskit/versions") return versionsId;
    },
    load(id) {
      if (id === versionsId)
        return `export default ${JSON.stringify(options.versionState ?? createVersionState(options.basePath))};`;
      if (id === stylesId) {
        return (
          (options.styles ?? [])
            .map((path) => `import ${JSON.stringify(resolve(projectRoot, path))};`)
            .join("\n") || "export {};"
        );
      }
    },
    async handleHotUpdate(context) {
      if (context.file === (options.watchConfigFile ?? configFile)) {
        await context.server.restart();
        return [];
      }
    },
    config() {
      return {
        define: {
          "process.env.DOCS_BASE_PATH": JSON.stringify(process.env.DOCS_BASE_PATH) ?? "undefined",
          "process.env.DOCS_SITE_URL": JSON.stringify(process.env.DOCS_SITE_URL) ?? "undefined",
        },
        resolve: {
          dedupe: ["react", "react-dom", "react-server-dom-webpack"],
          alias: {
            "virtual:docskit/config": configFile,
            "virtual:docskit/content": resolve(
              projectRoot,
              options.contentFile ?? "src/content.ts",
            ),
            "virtual:docskit/homepage": options.homepage
              ? resolve(projectRoot, options.homepage)
              : fileURLToPath(new URL("./homepage.js", import.meta.url)),
            "virtual:docskit/components": options.components
              ? resolve(projectRoot, options.components)
              : fileURLToPath(new URL("./overrides.js", import.meta.url)),
          },
        },
        server: {
          fs: {
            allow: [
              searchForWorkspaceRoot(projectRoot),
              fileURLToPath(new URL("../", import.meta.url)),
              ...assetDirectories,
            ],
          },
        },
        ssr: { noExternal: ["@pinanek/docskit"] },
        environments: {
          client: { optimizeDeps: clientOptimizeDeps },
          ssr: { optimizeDeps },
          rsc: {
            resolve: { external: ["takumi-js"] },
            optimizeDeps,
          },
        },
        optimizeDeps,
      };
    },
  };
  return [
    bindings,
    discoveryPlugin(options.discovery),
    archivePreviewPlugin(options.archiveDirectories ?? []),
    ogLogoPlugin(projectRoot, options),
    mdx({
      include: /\.(md|mdx)$/,
      format: "mdx",
      mdxExtensions: [".md", ".mdx"],
      remarkPlugins: [
        remarkGfm,
        remarkFrontmatter,
        [remarkMdxFrontmatter, { name: "metadata" }],
        remarkMath,
        remarkDefinitionList,
      ],
      remarkRehypeOptions: { handlers: defListHastHandlers },
      rehypePlugins: [
        rehypeAlert,
        rehypeFigure,
        rehypeKatex,
        rehypeSlug,
        rehypeToc,
        [rehypeComfit, { classPrefix: "syntax-" }],
        rehypeCodeBlock,
        rehypeCodeTabs,
      ],
    }),
  ];
}

export function defineDocsConfig(options: DocsBuildOptions = {}): import("waku/config").Config {
  return defineConfig({
    basePath: normalizeBasePath(options.basePath),
    ...(options.distDir ? { distDir: options.distDir } : {}),
    vite: {
      css: { transformer: "lightningcss", lightningcss: { drafts: { customMedia: true } } },
      plugins: docsPlugins(options),
    },
  });
}
