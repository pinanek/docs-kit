---
title: Write content
description: Author Markdown and MDX pages with frontmatter, links, alerts, code tabs, and generated API content.
---

# Write content

Put Markdown and MDX files under `content/`. Every page needs a title and
description in YAML frontmatter:

```md
---
title: Installation
description: Install My Project and run your first command.
---

# Installation

Follow these instructions to get started.
```

## Routes and links

| File                               | Public route              |
| ---------------------------------- | ------------------------- |
| `content/index.md`                 | `/docs/`                  |
| `content/installation.md`          | `/docs/installation/`     |
| `content/guides/index.mdx`         | `/docs/guides/`           |
| `content/api-references/index.md`  | `/api-references/`        |
| `content/api-references/python.md` | `/api-references/python/` |

Duplicate routes fail the build. Relative `.md` and `.mdx` links become public
page URLs while preserving query strings and anchors:

```md
Read [installation](./installation.md).
```

Put assets in `public/` and use paths such as `/images/example.svg`. Docs Kit adds
the configured base path to Markdown images and asset links.

## Code blocks and tabs

Fenced code is highlighted at build time and includes a copy button. Use
`title="filename"` to label a fence:

````md
```sh title="Install"
pnpm add my-project
```
````

Code tabs use block elements, with blank lines around each fenced block:

````mdx
<CodeTabs>
<CodeTab label="pnpm">

```sh
pnpm add my-project
```

</CodeTab>
<CodeTab label="yarn">

```sh
yarn add my-project
```

</CodeTab>
</CodeTabs>
````

Each tab needs a unique, nonempty label. Tab metadata is generated during the build.

## Alerts, images, and math

GitHub-style alerts support `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, and `CAUTION`:

```md
> [!TIP]
> Run a production build before checking search.
```

A standalone image’s title becomes its caption:

```md
![Architecture diagram](/images/architecture.svg "The request pipeline")
```

The pipeline also supports GitHub-flavored Markdown tables and task lists,
definition lists, and KaTeX math such as $a^2 + b^2 = c^2$.

## Generated API pages

Run your project’s API generator before `docs-kit dev` or `docs-kit build`. Write
its Markdown under `content/api-references/` and add links to `apiNavigation`.
Generated pages need the same frontmatter as authored pages.

Docs Kit renders the generated content; it does not require your project’s Python,
Rust, or Zig toolchain. API routes are omitted when there is no API content directory.
