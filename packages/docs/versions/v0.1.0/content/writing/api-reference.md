---
title: "API documentation"
description: "Render generated API Markdown alongside your guides, with separate navigation and versions."
---

# API documentation

Write generated API pages under `content/api-references/`. Docs Kit renders these
files with the same Markdown pipeline as your guides and gives them a separate
sidebar and route prefix.

## Generate the content

Run your API generator before starting or building the docs. Its output should
include YAML frontmatter with `title` and `description` on every page:

```md title="content/api-references/index.md"
---
title: API reference
description: Functions and types exposed by My Project.
---

# API reference

Choose a module from the sidebar.
```

That file supplies `/api-references/`. A file such as
`content/api-references/client.md` supplies `/api-references/client/`.

Docs Kit consumes the generated Markdown. Run any Python, Rust, Zig, or other
language tooling in your generation step before invoking Docs Kit. The renderer
does not run those toolchains for you.

## Add API navigation

Set `apiNavigation` in `docs-kit.config.ts`. The links must match generated pages:

```ts
apiNavigation: [
  {
    label: "API reference",
    items: [
      { label: "Overview", href: "/api-references/" },
      { label: "Client", href: "/api-references/client/" },
    ],
  },
],
```

With the default navbar, a nonempty `apiNavigation` array adds an API references
tab. If you configure `links` yourself, include an API link in that array too.
Without an API content directory, the CLI omits the API routes.

## Generate before each docs command

Add your generator to your project's scripts before `docs-kit dev`,
`docs-kit check`, and `docs-kit build`. This keeps page content and navigation in
step. Generate a navigation module alongside the pages when your API has enough
modules that maintaining links by hand would duplicate the generator's output.

In this repository, `packages/docs/generate-api.mjs` uses TypeDoc and
`typedoc-plugin-markdown`. It generates Markdown pages and an API navigation module
from the package's public TypeScript entry points. Run it from the repository root:

```sh
pnpm docs:api
```

The current API is labeled Next (unreleased). The docs workspace's snapshot script
runs its generator with `--release` to capture the numeric package version.

## Freeze API pages with a release

Generate the API for the release before taking a docs snapshot. The snapshot
copies generated pages and API navigation together, so an older release keeps its
own signatures and module list. The version selector shows the most recently
promoted release in each docs line, rather than every patch release. Keep current generated pages in `content/` and
follow [Versioning](../publishing/versioning.md) to publish snapshots.

The [package exports guide](../reference/package-exports.md) explains Docs Kit's
supported imports. The [generated API reference](/api-references/) contains their
signatures.
