---
title: Installation
description: Create a documentation project using pnpm and Docskit.
---

# Installation

Use Node 26 (minimum 22.13) and pnpm 12.23.0.

## From this repository

The package has not been published. From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm pack:lib
node packages/docskit/bin/docskit.mjs init /path/to/project/docs
```

Install the tarball in the new docs project:

```sh
cd /path/to/project/docs
pnpm add /path/to/docskit/pinanek-docskit-0.0.0.tgz
pnpm dev
```

Open `http://localhost:3000`. Replace the starter content and update
`docskit.config.ts` with your project’s name and navigation.

## After publication

Once the package is published, scaffolding will be:

```sh
pnpm dlx @pinanek/docskit init docs
cd docs
pnpm install
pnpm dev
```

`init` refuses to overwrite a nonempty directory. The generated project has one
dependency: `@pinanek/docskit`.

## Develop this documentation

From the repository root:

```sh
pnpm docs:dev
pnpm docs:check
pnpm docs:build
pnpm docs:preview
```

The dev, check, and build recipes compile the package before running the docs
workspace. Preview serves the last production build; search requires that build.
