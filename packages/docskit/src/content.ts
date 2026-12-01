import type { MetadataValues } from "./components/metadata.js";
import type { MDXModule } from "mdx/types";
import type { TocItem } from "./features/documentation/types.js";

export type DocumentModule = MDXModule & { toc: TocItem[]; metadata: MetadataValues };

export interface DocumentRecord {
  file: string;
  slug: string;
  metadata: MetadataValues;
  load: () => Promise<DocumentModule>;
}

export interface DocumentCollection {
  getDocument(path: string): DocumentRecord;
  getStaticPaths(section?: "docs" | "api-references"): string[][];
  resolveDocumentLink(href: string | undefined, file: string): string | undefined;
  isApiReference(slug: string): boolean;
}

export function createDocuments(
  modules: Record<string, () => Promise<DocumentModule>>,
): DocumentCollection {
  const entries = Object.entries(modules)
    .map(([file, load]) => ({ file, load, slug: documentSlug(file) }))
    .sort((left, right) => left.slug.localeCompare(right.slug));
  const documents = new Map(entries.map((document) => [document.slug, document]));

  if (documents.size !== entries.length) {
    throw new Error("Documentation files resolve to duplicate routes");
  }

  function documentSlug(file: string): string {
    return file
      .replace(/^\/content\//, "")
      .replace(/(^|\/)index\.(?:md|mdx)$/, "")
      .replace(/\.(?:md|mdx)$/, "");
  }

  function isApiReference(slug: string): boolean {
    return slug === "api-references" || slug.startsWith("api-references/");
  }

  function resolveDocumentLink(href: string | undefined, file: string): string | undefined {
    if (!href || href.startsWith("#")) return href;

    const url = new URL(href, `https://docs.invalid${file}`);
    if (
      url.origin !== "https://docs.invalid" ||
      !url.pathname.startsWith("/content/") ||
      !/\.(md|mdx)$/.test(url.pathname)
    ) {
      return href;
    }

    const slug = documentSlug(url.pathname);
    const route = isApiReference(slug) ? `/${slug}` : `/docs${slug ? `/${slug}` : ""}`;
    return `${route.replace(/\/$/, "")}/${url.search}${url.hash}`;
  }

  function getStaticPaths(section: "docs" | "api-references" = "docs"): string[][] {
    return entries.flatMap(({ slug }) => {
      if (!slug || slug === "api-references") return [];
      const apiReference = isApiReference(slug);
      if (apiReference !== (section === "api-references")) return [];

      return [(apiReference ? slug.slice("api-references/".length) : slug).split("/")];
    });
  }

  function getDocument(path: string) {
    const document = documents.get(path);
    if (!document) throw new Error(`Unknown documentation page: ${path}`);
    return {
      ...document,
      metadata: {},
      load: async () => {
        const module = await document.load();
        if (!module.metadata?.title?.trim() || !module.metadata.description?.trim()) {
          throw new Error(`${document.file}: frontmatter requires title and description`);
        }
        return module;
      },
    };
  }

  return { getDocument, getStaticPaths, resolveDocumentLink, isApiReference };
}
