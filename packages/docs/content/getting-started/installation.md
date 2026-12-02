---
title: "Installation"
description: "Create a docs project with pnpm, install Docskit, and start development."
---

# Installation

Use Node 26 and pnpm 12.23.0 when following these instructions. The package's
minimum Node version is 22.13.

## Install from a local package

You can build a tarball from the checked-out version and install it in another
project.

From the Docskit repository root:

```sh
pnpm install --frozen-lockfile
pnpm pack:lib
node packages/docskit/bin/docskit.mjs init /path/to/project/docs
```

Replace `/path/to/project/docs` with the directory you want to create. `init`
requires an empty directory and writes the starter config, content, and scripts.

Install the tarball in that new project. Replace `/path/to/docskit` with the
location of this repository, and replace `<version>` with the version in the
filename printed by `pnpm pack:lib`:

```sh
cd /path/to/project/docs
pnpm add "/path/to/docskit/pinanek-docskit-<version>.tgz"
pnpm dev
```

Open `http://localhost:3000`. The starter has a homepage, a documentation overview,
and an installation page. Its package dependency is `@pinanek/docskit`.

## Install a published version

Use the published CLI to create the same starter:

```sh
pnpm dlx @pinanek/docskit init docs
cd docs
pnpm install
pnpm dev
```

## Set your site identity

Edit the `name`, `description`, and `url` fields in `docskit.config.ts`. Use your
public origin for `url`, such as `https://docs.example.com`. The development
server can still run locally; `url` supplies canonical and social metadata.

Run project commands from the directory containing `docskit.config.ts`:

| Command        | Result                                             |
| -------------- | -------------------------------------------------- |
| `pnpm dev`     | Start development, normally on port 3000           |
| `pnpm check`   | Check configuration and TypeScript components      |
| `pnpm build`   | Render static pages and generate search in `dist/` |
| `pnpm preview` | Serve the completed production build               |

Use `pnpm dev --port 3001` if port 3000 is occupied. Stop the server with Ctrl+C.

Next, [write your first page](./first-page.md) and add it to the sidebar. For
library development and workspace commands, use the
[contributor guide](https://github.com/pinanek/docskit/blob/main/CONTRIBUTING.md).
