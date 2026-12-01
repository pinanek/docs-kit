# @pinanek/docskit

Build opinionated static documentation sites with Markdown, search, and versioning.
Configure your site in `docskit.config.ts`; the package supplies the reading
interface and build tooling.

[![npm](https://img.shields.io/npm/v/@pinanek/docskit.svg)](https://www.npmjs.com/package/@pinanek/docskit)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[Documentation](https://docskit.pinanek.me/docs/) · [npm](https://www.npmjs.com/package/@pinanek/docskit) · [GitHub](https://github.com/pinanek/docskit)

## Installation

Create a docs project with pnpm:

```sh
pnpm dlx @pinanek/docskit init docs
cd docs
pnpm install
pnpm dev
```

For installation from a local tarball, see the
[installation guide](https://docskit.pinanek.me/docs/getting-started/installation/).

## Usage

Set your site identity and navigation:

```ts title="docskit.config.ts"
import { defineDocs } from "@pinanek/docskit";

export default defineDocs({
  name: "My Project",
  description: "Documentation for My Project.",
  url: "https://docs.example.com",
  navigation: [
    {
      label: "Start here",
      items: [{ label: "Overview", href: "/docs/" }],
    },
  ],
});
```

Write pages under `content/`. Each page needs a title and description:

```md title="content/index.md"
---
title: My Project
description: Get started with My Project.
---

# My Project

Read the guide to get started.
```

The starter includes development, type-checking, build, and preview scripts:

```sh
pnpm check
pnpm build
pnpm preview
```

Publish the complete `dist/` directory, including its search files.

See the [configuration reference](https://docskit.pinanek.me/docs/reference/configuration/)
for settings and defaults, [branding](https://docskit.pinanek.me/docs/customization/branding/)
for logos and favicons, and [versioning](https://docskit.pinanek.me/docs/publishing/versioning/)
for stable and unreleased documentation.

## License

[MIT](LICENSE). Source attribution and copyright notices are retained in the license.
