import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "waku/config";
import { normalizePath, searchForWorkspaceRoot, type Plugin, type PluginOption } from "vite";
import { footerIconModule } from "./plugins/footer-icons.js";
import { markdownPlugin } from "./plugins/markdown.js";
import { ogLogoPlugin } from "./plugins/og-logo.js";
import { archivePreviewPlugin, type ArchivePreviewOptions } from "./plugins/archive-preview.js";
import { createVersionState, type VersionState } from "./versions.js";
import {
  normalizeBasePath,
  type ThemeAsset,
  type OgImageConfig,
  type FooterLink,
} from "./config.js";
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
  footerLinks?: FooterLink[];
  og?: OgImageConfig | false;
  /** Paths relative to the consuming app root. */
  configFile?: string;
  contentFile?: string;
  watchConfigFile?: string;
  versionState?: VersionState;
  archivePreview?: ArchivePreviewOptions;
  discovery?: DiscoveryOptions;
}

export function docsPlugins(options: DocsBuildOptions = {}): PluginOption[] {
  const projectRoot = options.projectRoot ?? process.cwd();
  const configFile = resolve(projectRoot, options.configFile ?? "docskit.config.ts");
  const footerIconsId = "\0docskit:footer-icons";
  const stylesId = "\0docskit:styles";
  const versionsId = "\0docskit:versions";
  const customStyles = (options.styles ?? []).map((path) => resolve(projectRoot, path));
  const optimizeDeps = { exclude: ["@pinanek/docskit", "takumi-js", "lucide-react"] };
  const clientOptimizeDeps = {
    ...optimizeDeps,
    // Waku discovers client components during rendering. Optimize their shared
    // dependencies up front so discovery does not invalidate in-flight requests.
    include: [
      "@base-ui/react/autocomplete",
      "@base-ui/react/button",
      "@base-ui/react/collapsible",
      "@base-ui/react/dialog",
      "@base-ui/react/popover",
      "@base-ui/react/select",
      "@base-ui/react/tabs",
      "@react-spring/web",
      "tinykeys",
      // Unbundled Base UI imports can still reach these CommonJS shims.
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
    configureServer(server) {
      const globalStyle = fileURLToPath(new URL("./styles/index.css", import.meta.url));

      // SSR links request CSS directly, so warm that transform instead of its JS wrapper.
      for (const file of [globalStyle, ...customStyles]) {
        const path = normalizePath(file).replace(/^\//, "");
        void server.environments.client?.warmupRequest(`/@fs/${path}?direct`);
      }
    },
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
      if (id === "virtual:docskit/footer-icons") return footerIconsId;
      if (id === "virtual:docskit/styles") return stylesId;
      if (id === "virtual:docskit/versions") return versionsId;
    },
    load(id) {
      if (id === footerIconsId) return footerIconModule(options.footerLinks ?? []);
      if (id === versionsId)
        return `export default ${JSON.stringify(options.versionState ?? createVersionState(options.basePath))};`;
      if (id === stylesId) {
        return (
          customStyles.map((path) => `import ${JSON.stringify(path)};`).join("\n") || "export {};"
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
          watch: { ignored: ["**/.docskit/archive-runtimes/**"] },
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
    ...(options.archivePreview ? [archivePreviewPlugin(options.archivePreview)] : []),
    ogLogoPlugin(projectRoot, options),
    markdownPlugin(),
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
