---
title: Package exports
description: Supported imports for configuration, custom components, content, styles, and Markdown types.
---

# Package exports

The [generated API reference](/api-references/) contains signatures and type
definitions for the public entry points. Each documentation line shows the API
from its selected published snapshot.

Use `@pinanek/docs-kit` for configuration and types. Import React components from
their dedicated entry points so configuration can load without a React server
environment.

```ts
import { defineDocs } from "@pinanek/docs-kit";
import type { DocsConfig, MDXComponents, MetadataValues } from "@pinanek/docs-kit";
```

## Entry points

| Import                         | Exports                                                                                      | Use                                                           |
| ------------------------------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `@pinanek/docs-kit`            | `defineDocs`, configuration types, content types, metadata types, navigation and URL helpers | Config files and type imports                                 |
| `@pinanek/docs-kit/config`     | Same as the root import                                                                      | Explicit configuration entry point                            |
| `@pinanek/docs-kit/link`       | `Link`                                                                                       | Client navigation in custom components                        |
| `@pinanek/docs-kit/metadata`   | `Metadata`, `MetadataValues`                                                                 | Page title, canonical URL, and social metadata                |
| `@pinanek/docs-kit/mdx`        | `components`                                                                                 | Built-in Markdown component map                               |
| `@pinanek/docs-kit/layout`     | `RootElement`, `SiteLayout`, `DocsLayout`                                                    | Shared layouts for advanced integrations                      |
| `@pinanek/docs-kit/content`    | `createDocuments`, `DocumentModule`, `DocumentRecord`, `DocumentCollection`                  | Content collection and Markdown link resolution               |
| `@pinanek/docs-kit/documents`  | `Document`, `getStaticPaths`                                                                 | Configured documentation rendering                            |
| `@pinanek/docs-kit/styles.css` | Shared stylesheet                                                                            | Advanced integrations that supply their own application shell |
| `@pinanek/docs-kit/client`     | Ambient `*.md` and `*.mdx` declarations                                                      | Markdown imports in TypeScript                                |

The CLI loads the shared stylesheet and Markdown declarations automatically.
Custom homepages normally need only `link` and `metadata`. The configured
`metadata`, `mdx`, `layout`, and `documents` modules run inside a Docs Kit site;
they use its configuration, styles, or generated content.

Without the CLI, load Markdown declarations from a declaration file such as
`env.d.ts`:

```ts title="env.d.ts"
import "@pinanek/docs-kit/client";
```

This entry point contains types only; do not import it from runtime JavaScript.

The root exports `DocsConfig`, `ResolvedDocsConfig`, `NavLink`, `FooterLink`,
`Group`, `Item`, `ThemeAsset`, `OgImageConfig`, `VersioningConfig`, `MDXComponents`, `MetadataValues`,
`DocumentModule`, `DocumentRecord`, `DocumentCollection`, and `TocItem` as types.
Use `import type` for these exports.

## URL and navigation helpers

- `normalizeBasePath(path)` normalizes a deployment path, such as `/project/`.
- `withBasePath(path, basePath)` prefixes a local URL and preserves external URLs.
- `pagePath(path)` adds a trailing slash to page URLs while preserving assets,
  queries, and fragments.
- `flattenNavigation(items)` returns links from navigation groups.

The shared link and metadata components already handle deployment paths. Use the
helpers when constructing URLs outside those components.

## Internal modules

Paths under `@pinanek/docs-kit/internal/*` support the generated application.
They include framework configuration, runtime layouts and routes, OG generation,
and virtual-module declarations. They may change with the implementation; use
the public entry points in project code.

Keep custom components in your project and reference them through
`docs-kit.config.ts`. See [Components and styles](../customization/components-and-styles.mdx) for examples.
