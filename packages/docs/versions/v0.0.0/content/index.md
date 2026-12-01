---
title: Docs Kit
description: An opinionated documentation package with Markdown, search, themes, and a complete reading interface.
---

# Docs Kit

Docs Kit turns Markdown and a config file into a documentation site. Install one
package; it supplies navigation, a table of contents, search, themes, fonts, and
the Markdown pipeline.

This site uses Docs Kit itself. Its source lives in this repository’s `packages/docs/`
directory and depends on the local package through the pnpm workspace.
Its custom homepage is selected in `docs-kit.config.ts`; the implementation lives
in `packages/docs/components/homepage.tsx` and `packages/docs/components/home/`.

## Your project

```text
docs/
  docs-kit.config.ts
  package.json
  content/
    index.md
  public/
```

Write guides under `content/` and put assets in `public/`. Configure branding and
navigation in `docs-kit.config.ts`. Framework setup and route files are managed
internally in an ignored `.docs-kit/` directory.

## Included

- Responsive navigation, nested sidebar groups, and a table of contents.
- Light, dark, and system themes with self-hosted fonts.
- Markdown and MDX, build-time syntax highlighting, copyable code, and code tabs.
- GitHub alerts, image captions, tables, definition lists, and math.
- Static HTML, Pagefind search, canonical URLs, and subpath deployment.

## Get started

Follow [installation](./installation.md), then [configure your site](./configuration.md)
and [write your first page](./content.md).

Project-specific homepages, styles, and Markdown components are supported through
explicit [customization options](./customization.md).
