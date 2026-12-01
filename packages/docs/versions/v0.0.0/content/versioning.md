---
title: Documentation versions
description: Snapshot documentation and navigation, switch versions, and publish archives as static files.
---

# Documentation versions

Versioning is optional. Enable it in `docs-kit.config.ts`:

```ts
versioning: {
  currentLabel: "Latest",
},
```

The current docs stay in `content/` and keep their existing URLs. The navbar shows
a version selector; on smaller screens it lives in the main menu. Without
snapshots, the selector shows only the current label.

## Create a snapshot

Before updating documentation for the next release, run this command from the
directory containing `docs-kit.config.ts`:

```sh
pnpm exec docs-kit version v1
```

The command copies the current content and saves its navigation:

```text
content/                   # Current documentation
versions/
  versions.json            # Snapshot IDs, newest first
  v1/
    content/
    navigation.json
```

Commit `versions/` with your source. Keep editing `content/` for the next release.
The snapshot command refuses to overwrite an existing version. IDs such as `v1`,
`v2.1`, and `v3-beta` are supported: use 1–64 lowercase letters, digits, dots,
underscores, or hyphens, starting with a letter or digit.

Snapshots save the guide sidebar, API sidebar, and navbar links. Branding, public
assets, styles, and custom Markdown components come from the current project, so
keep shared components compatible with archived Markdown. The main homepage stays
shared across versions.

## Routes and navigation

| Page           | Current               | Snapshot `v1`              |
| -------------- | --------------------- | -------------------------- |
| Guide overview | `/docs/`              | `/v/v1/docs/`              |
| Installation   | `/docs/installation/` | `/v/v1/docs/installation/` |
| API overview   | `/api-references/`    | `/v/v1/api-references/`    |

The configured deployment base path prefixes all these URLs. Navigation and
relative Markdown links stay inside the selected version. Each archive has its
own search index and canonical URLs, and displays a banner linking to the current
documentation. Social images use the current project’s configured image.

Switching versions keeps the same page, query, and fragment when that page
exists. Otherwise, it opens the destination version’s guide overview. The logo
always links back to the shared homepage.

`/v/` is reserved for archives when versioning has snapshots. Keep project assets
outside `public/v/`.

## Develop and publish

```sh
pnpm exec docs-kit check
pnpm exec docs-kit build
pnpm exec docs-kit preview
```

Build generates the current site and every snapshot into one static `dist/`
directory. Publish the whole directory. Each snapshot adds another site build,
so keep snapshots for releases that need distinct documentation.

Development builds archive previews at startup and serves them alongside the
current development site. Current content keeps normal live updates. Restart
`docs-kit dev` after creating or editing snapshots, changing versioning settings, or to refresh an archive’s
shared styles and branding. Production preview uses the completed static output.

To remove an archive, remove its ID from `versions/versions.json`, remove its
directory, and rebuild. Set `versioning: false` to stop publishing all archives
while retaining the committed snapshots.
