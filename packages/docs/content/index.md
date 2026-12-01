---
title: "Docskit"
description: "Build opinionated static documentation sites with Markdown, search, and versioning."
---

# Docskit

Docskit turns Markdown and a config file into a documentation site. The package
provides the reading interface: navigation, search, a table of contents, themes,
fonts, and code highlighting. You write the pages and choose your branding.

## Start a site

[Install Docskit](./getting-started/installation.md), then
[write your first page](./getting-started/first-page.md). The
[project structure guide](./getting-started/project-structure.md) explains which
files to edit and what the build generates.

```text
docs/
  docskit.config.ts
  package.json
  content/
    index.md
  public/
```

The build produces a static `dist/` directory with HTML, assets, route payloads,
and a search index. Publish that directory to your static host.

## Find a guide

| Task                                                | Read                                                           |
| --------------------------------------------------- | -------------------------------------------------------------- |
| Format a page or add an alert                       | [Markdown](./writing/markdown.md)                              |
| Show commands in tabs                               | [Code blocks](./writing/code-blocks.md)                        |
| Organize the sidebar or add GitHub to the navbar    | [Navigation and links](./writing/navigation-and-links.md)      |
| Add logos, a favicon, or footer links               | [Branding](./customization/branding.md)                        |
| Add React pages or a custom homepage                | [Pages](./customization/pages.md)                              |
| Add generated API documentation                     | [API documentation](./writing/api-reference.md)                |
| Publish stable and unreleased docs                  | [Versioning](./publishing/versioning.md)                       |
| Build and upload your site                          | [Deployment](./publishing/deployment.md)                       |
| Generate a sitemap, Markdown exports, or edit links | [Discovery and sharing](./publishing/discovery-and-sharing.md) |

Use the [configuration reference](./reference/configuration.md) to look up a
setting, or the [API reference](/api-references/) for TypeScript signatures.

This site uses the local Docskit package. Its source is in `packages/docs/`.
To work on the library or this site, read the repository's
[contributor guide](https://github.com/pinanek/docskit/blob/main/CONTRIBUTING.md).
