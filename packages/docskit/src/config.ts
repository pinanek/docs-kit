export type NavLink = { label: string; href: string };
export type FooterLink = NavLink & { icon?: string };
export type { MDXComponents } from "mdx/types";
export type Group = { label: string; items: Item[] };
export type Item = NavLink | Group;
export type ThemeAsset = string | { light: string; dark: string };

export interface SitemapConfig {
  includeNext?: boolean;
  includeArchives?: boolean;
}

export interface EditLinkConfig {
  /** HTTP(S) URL template with :path replaced by the content-relative filename. */
  pattern: string;
  text?: string;
}

export interface VersioningConfig {
  currentLabel?: string;
  defaultVersion?: "latest" | "next";
}

export interface OgImageConfig {
  title?: string;
  highlight?: string;
  description?: string;
  footer?: string;
  /** Local public asset URL. Defaults to the site's light logo. */
  logo?: string | false;
}

export interface DocsConfig {
  name: string;
  description: string;
  /** Public origin, e.g. https://example.com. */
  url: string;
  title?: string;
  basePath?: string;
  repository?: string;
  image?: string;
  imageAlt?: string;
  logo?: ThemeAsset;
  favicon?: ThemeAsset;
  /** Automatic 1200 × 630 social image. Set false to disable generation. */
  og?: OgImageConfig | false;
  /** Enable documentation snapshots and a version selector. */
  versioning?: VersioningConfig | false;
  /** Generate sitemap.xml. Next and archives are excluded once stable docs exist. */
  sitemap?: SitemapConfig | boolean;
  /** Generate robots.txt with the sitemap URL. Defaults to true. */
  robots?: boolean;
  /** Export Markdown and LLM files and show page copy/download actions. Defaults to true. */
  markdown?: boolean;
  /** Show source editing links on live authored pages; frozen snapshots are excluded. */
  editLink?: EditLinkConfig | false;
  lang?: string;
  copyright?: string;
  navigation: Group[];
  apiNavigation?: Group[];
  links?: NavLink[];
  footerLinks?: FooterLink[];
  /** Project-relative module exporting a default React homepage. */
  homepage?: string;
  /** Static routes mapped to project-relative modules exporting a default React page. */
  pages?: Record<string, string>;
  /** Project-relative module exporting a default MDX component map. */
  components?: string;
  /** Project-relative CSS files, loaded after the built-in styles. */
  styles?: string[];
}

export function normalizeBasePath(path = "/"): string {
  if (!path.startsWith("/") || path.startsWith("//") || /[?#\\]/.test(path)) {
    throw new Error("basePath must be a pathname starting with one slash");
  }
  return path === "/" ? "/" : `/${path.split("/").filter(Boolean).join("/")}/`;
}

export interface ResolvedDocsConfig extends DocsConfig {
  title: string;
  basePath: string;
  lang: string;
  copyright: string;
  links: NavLink[];
  footerLinks: FooterLink[];
  apiNavigation: Group[];
  og: OgImageConfig | false;
  versioning: Required<VersioningConfig> | false;
  sitemap: Required<SitemapConfig> | false;
  robots: boolean;
  markdown: boolean;
  editLink: Required<EditLinkConfig> | false;
}

export function defineDocs(config: DocsConfig): ResolvedDocsConfig {
  if (!config.name.trim()) throw new Error("A site name is required");

  for (const [path, module] of Object.entries(config.pages ?? {})) {
    if (
      !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)+$/.test(path) ||
      /^\/(?:docs|api-references|next|v|404)\//.test(path)
    ) {
      throw new Error(`Invalid custom page route: ${path}. Use a static path such as /logos/.`);
    }

    if (typeof module !== "string" || !module.trim()) {
      throw new Error(`Missing component module for custom page: ${path}`);
    }
  }

  const origin = new URL(config.url);
  if (!["http:", "https:"].includes(origin.protocol)) throw new Error("url must use http or https");
  if (config.editLink) {
    const editUrl = new URL(config.editLink.pattern.replaceAll(":path", "index.md"));
    if (
      !config.editLink.pattern.includes(":path") ||
      !["http:", "https:"].includes(editUrl.protocol)
    )
      throw new Error("editLink.pattern must be an HTTP(S) URL containing :path");
  }
  if (
    config.versioning &&
    !config.versioning.currentLabel?.trim() &&
    config.versioning.currentLabel !== undefined
  ) {
    throw new Error("versioning.currentLabel must not be empty");
  }
  if (
    config.versioning &&
    config.versioning.defaultVersion !== undefined &&
    !["latest", "next"].includes(config.versioning.defaultVersion)
  ) {
    throw new Error("versioning.defaultVersion must be latest or next");
  }

  const generateOg =
    config.og !== false &&
    (config.image === undefined || (config.image === "/og.png" && config.og !== undefined));

  return {
    ...config,
    ...(generateOg && config.image === undefined ? { image: "/og.png" } : {}),
    imageAlt: config.imageAlt ?? `${config.name} — ${config.description}`,
    og: generateOg ? (config.og ?? {}) : false,
    sitemap:
      config.sitemap === false
        ? false
        : {
            includeNext: typeof config.sitemap === "object" && config.sitemap.includeNext === true,
            includeArchives:
              typeof config.sitemap === "object" && config.sitemap.includeArchives === true,
          },
    robots: config.robots ?? true,
    markdown: config.markdown ?? true,
    editLink: config.editLink
      ? { pattern: config.editLink.pattern, text: config.editLink.text ?? "Edit this page" }
      : false,
    versioning: config.versioning
      ? {
          currentLabel: config.versioning.currentLabel ?? "Next (unreleased)",
          defaultVersion: config.versioning.defaultVersion ?? "latest",
        }
      : false,
    title: config.title ?? config.name,
    basePath: normalizeBasePath(config.basePath),
    lang: config.lang ?? "en",
    copyright: config.copyright ?? `${config.name} contributors`,
    links: config.links ?? [
      { label: "Documentation", href: "/docs/" },
      ...(config.apiNavigation?.length
        ? [{ label: "API references", href: "/api-references/" }]
        : []),
    ],
    footerLinks: config.footerLinks ?? [],
    apiNavigation: config.apiNavigation ?? [],
  };
}

/** Preserve assets, external URLs, queries and fragments. */
export function pagePath(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const end = path.search(/[?#]/);
  const pathname = end === -1 ? path : path.slice(0, end);
  if (pathname.endsWith("/") || /\.[^/]+$/.test(pathname)) return path;
  return `${pathname}/${end === -1 ? "" : path.slice(end)}`;
}

export function withBasePath(path: string, basePath: string): string {
  return path.startsWith("/") && !path.startsWith("//")
    ? normalizeBasePath(basePath).replace(/\/$/, "") + path
    : path;
}

export function flattenNavigation(items: Item[]): NavLink[] {
  return items.flatMap((item) => ("items" in item ? flattenNavigation(item.items) : [item]));
}
