import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import remarkGfm from "remark-gfm";
import remarkFrontmatter from "remark-frontmatter";
import remarkStringify from "remark-stringify";
import remarkMath from "remark-math";
import { remarkDefinitionList } from "remark-definition-list";
import { parse } from "yaml";
import type { Root } from "mdast";
import type { MetadataValues } from "../components/metadata.js";
import { createDocuments } from "../content.js";
import { withBasePath, type ResolvedDocsConfig } from "../config.js";
import type { DocsVersion, VersionState } from "../versions.js";
import { documentPath, documentSlug, markdownPath } from "./document-path.js";
import { indexVersion } from "./indexing.js";

export interface DiscoverySite {
  entry: DocsVersion;
  contentRoot: string;
}

export interface DiscoveryOptions {
  config: ResolvedDocsConfig;
  sites: DiscoverySite[];
  state: VersionState;
}

interface ExportNode {
  type: string;
  children?: ExportNode[];
  url?: string;
  value?: string;
  name?: string | null;
  attributes?: { type: string; name?: string; value?: unknown }[];
}

const processor = unified()
  .use(remarkParse)
  .use(remarkMdx)
  .use(remarkGfm)
  .use(remarkFrontmatter)
  .use(remarkMath)
  .use(remarkDefinitionList)
  .use(remarkStringify);

async function sourceFiles(root: string, prefix = ""): Promise<string[]> {
  const files: string[] = [];
  for (const entry of await readdir(join(root, prefix), { withFileTypes: true })) {
    const path = prefix + entry.name;
    if (
      entry.isDirectory() ||
      (entry.isSymbolicLink() && (await stat(join(root, path))).isDirectory())
    ) {
      files.push(...(await sourceFiles(root, path + "/")));
    } else if (/\.(md|mdx)$/.test(path)) files.push(path);
  }
  return files.sort();
}

function xml(value: string): string {
  return value.replace(/[<>&"']/g, (char) => {
    return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[char]!;
  });
}

/** Generated routes include their deployment prefix; disk files do not. */
export async function writeDiscoveryFiles(
  options: DiscoveryOptions,
  output: string,
): Promise<void> {
  for (const [path, content] of await createDiscoveryFiles(options)) {
    const target = join(output, path.slice(options.config.basePath.length));
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content);
  }
}

export async function createDiscoveryFiles(
  options: DiscoveryOptions,
): Promise<Map<string, string>> {
  const { config, sites, state } = options;
  const output = new Map<string, string>();
  const absolute = (path: string) => new URL(path, config.url).href;
  const canonical = new Set([
    ...(config.homepage ? [absolute(config.basePath)] : []),
    ...Object.keys(config.pages ?? {}).map((path) => absolute(withBasePath(path, config.basePath))),
  ]);

  for (const site of sites) {
    const names = await sourceFiles(site.contentRoot);
    const documents = createDocuments(
      Object.fromEntries(
        names.map((file) => [
          `/content/${file}`,
          async () => {
            throw new Error("Source-only collection");
          },
        ]),
      ),
    );
    const canonicalBase =
      state.entries.find(({ id }) => id === site.entry.id)?.basePath ?? site.entry.basePath;
    const exports: {
      title: string;
      description: string;
      url: string;
      body: string;
      api: boolean;
    }[] = [];

    for (const name of names) {
      const file = `/content/${name}`;
      const route = documentPath(documentSlug(file));
      const url = absolute(withBasePath(route, canonicalBase));
      const tree = processor.parse(await readFile(join(site.contentRoot, name), "utf8"));
      const frontmatter = tree.children.find((node) => node.type === "yaml");
      const metadata: MetadataValues = frontmatter ? parse(frontmatter.value) : {};
      if (
        !metadata ||
        typeof metadata.title !== "string" ||
        !metadata.title.trim() ||
        typeof metadata.description !== "string" ||
        !metadata.description.trim()
      ) {
        throw new Error(`${name}: frontmatter requires title and description`);
      }

      if (!metadata.noIndex && indexVersion(site.entry, config, state.latestId)) canonical.add(url);
      if (!config.markdown) continue;

      const resolveUrl = (href: string) => {
        if (href.startsWith("#") || /^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith("//"))
          return href;
        const destination = documents.resolveDocumentLink(href, file) ?? href;
        return new URL(withBasePath(destination, canonicalBase), url).href;
      };
      const transform = (node: ExportNode): ExportNode[] => {
        if (["yaml", "mdxjsEsm", "mdxFlowExpression", "mdxTextExpression"].includes(node.type))
          return [];
        if (node.children) node.children = node.children.flatMap(transform);
        if (node.url) node.url = resolveUrl(node.url);
        if (node.type === "mdxJsxFlowElement" || node.type === "mdxJsxTextElement") {
          const children = node.children ?? [];
          const label =
            node.name === "CodeTab"
              ? node.attributes?.find((attr) => attr.name === "label")?.value
              : undefined;
          return typeof label === "string"
            ? [
                {
                  type: "heading",
                  depth: 3,
                  children: [{ type: "text", value: label }],
                } as ExportNode,
                ...children,
              ]
            : children;
        }
        return [node];
      };
      const cleaned = transform(tree)[0] as Root;
      const body = processor.stringify(cleaned).trim();
      const text = `${cleaned.children[0]?.type === "heading" && cleaned.children[0].depth === 1 ? "" : `# ${metadata.title}\n\n`}${body}\n\nSource: ${url}\n`;
      const markdownUrl = absolute(withBasePath(markdownPath(route), canonicalBase));
      output.set(withBasePath(markdownPath(route), site.entry.basePath), text);
      if (!metadata.noIndex)
        exports.push({
          title: metadata.title,
          description: metadata.description,
          url: markdownUrl,
          body: text,
          api: route.startsWith("/api-references/"),
        });
    }

    if (config.markdown) {
      const header = `# ${config.name}\n\n> ${config.description}\n\nDocumentation version: ${site.entry.label}\n`;
      const sections = [false, true]
        .map((api) => {
          const pages = exports.filter((page) => page.api === api);
          return pages.length
            ? `\n## ${api ? "API reference" : "Documentation"}\n\n${pages.map((page) => `- [${page.title.replace(/[[\]\r\n]/g, " ")}](${page.url}): ${page.description.replace(/[\r\n]/g, " ")}`).join("\n")}\n`
            : "";
        })
        .join("");
      output.set(withBasePath("/llms.txt", site.entry.basePath), header + sections);
      output.set(
        withBasePath("/llms-full.txt", site.entry.basePath),
        header + "\n" + exports.map((page) => `---\n\n${page.body}`).join("\n"),
      );
    }
  }

  if (config.sitemap !== false) {
    const entries = [...canonical]
      .sort()
      .map((url) => `  <url><loc>${xml(url)}</loc></url>`)
      .join("\n");
    output.set(
      withBasePath("/sitemap.xml", config.basePath),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    );
  }
  if (config.robots) {
    output.set(
      withBasePath("/robots.txt", config.basePath),
      `User-agent: *\nAllow: /\n${config.sitemap === false ? "" : `\nSitemap: ${absolute(withBasePath("/sitemap.xml", config.basePath))}\n`}`,
    );
  }
  return output;
}
