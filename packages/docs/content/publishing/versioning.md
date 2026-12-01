---
title: Documentation versions
description: Separate unreleased documentation from stable releases with explicit publication state.
---

# Documentation versions

Enable versioning in `docs-kit.config.ts`:

```ts
versioning: {
  currentLabel: "Next (unreleased)",
  defaultVersion: "latest",
},
```

Keep editing `content/` for the next release. Production serves the latest
published snapshot at the default documentation URLs. Before the first
publication, those URLs show Next. Set `defaultVersion: "next"` to keep Next at
the default URLs instead; the latest release then uses its versioned URL.

A version selector appears above the guide and API sidebar navigation. On smaller
screens, open the documentation navigation to switch versions. Pending snapshots
are hidden. Next displays an unreleased notice, older releases link to latest
stable, and latest stable has no archive notice.

## Snapshot and publish

Run commands from the directory containing `docs-kit.config.ts`:

```sh
pnpm exec docs-kit version v1.0.0
```

This copies content and navigation into an immutable, pending snapshot:

```text
content/                   # Next, edited continuously
versions/
  versions.json            # Explicit publication state
  v1.0.0/
    content/
    navigation.json
```

Commit the snapshot with your release. Once that release is published, promote it:

```sh
pnpm exec docs-kit promote v1.0.0
```

Promotion records the snapshot as published and sets the stable pointer. It does
not publish a package or deploy your site. Commit the manifest and rebuild. This
repository's release workflow performs promotion after successful npm publication.

```json
{
  "latest": "v1.0.0",
  "versions": [
    { "id": "v1.1.0", "status": "pending" },
    { "id": "v1.0.0", "status": "published" }
  ]
}
```

`latest` must reference a published snapshot, or be `null` before the first release.
Legacy array manifests are read as pending snapshots: promote released versions
explicitly rather than inferring publication from a directory name.

Snapshots cannot be overwritten. IDs accept 1–64 lowercase letters, digits, dots,
underscores, or hyphens, starting with a letter or digit. A leading `v` before a
number is omitted from URLs, so `v1.0.0` uses `/v/1.0.0/`. IDs that would produce
the same URL are rejected.

## Production routes

| Page           | Latest stable         | Next                       | Older `v0.9.0`                |
| -------------- | --------------------- | -------------------------- | ----------------------------- |
| Guide overview | `/docs/`              | `/next/docs/`              | `/v/0.9.0/docs/`              |
| Installation   | `/docs/installation/` | `/next/docs/installation/` | `/v/0.9.0/docs/installation/` |
| API overview   | `/api-references/`    | `/next/api-references/`    | `/v/0.9.0/api-references/`    |

The deployment base path prefixes every route. Switching versions preserves the
page, query, and fragment when the destination contains that page; otherwise it
opens that version's guide overview. Each version has its own search index and
canonical URLs. When Next also occupies the default URLs, documentation canonicals
point to `/next/`.

Snapshots save the guide sidebar, API sidebar, and navbar links. Branding, public
assets, styles, and custom Markdown components come from the current project.
Keep shared components compatible with archived Markdown. The homepage remains
shared, and the logo always links back to it. Social images use the shared image.

`public/v/` and `public/next/` are reserved while versioning is enabled.

## Develop and build

```sh
pnpm exec docs-kit dev
pnpm exec docs-kit check
pnpm exec docs-kit build
pnpm exec docs-kit preview
```

Development opens Next at the default URLs with live updates. Published releases
are available at `/v/<version>/`; their previews and the `/next/` preview are built
at startup. Use the default development URLs while editing. Restart after changing
snapshots, publication state, version settings, or shared branding for previews.

Production builds the default site, Next, and published releases into one static
`dist/`. Preview uses these production routes. Pending snapshots are validated but
never included in output. Every published release adds a site build, so retain
versions that need distinct documentation.

To remove an old release, remove its manifest entry and directory, then rebuild.
If removing latest stable, point `latest` at another published snapshot or `null`.
Set `versioning: false` to build only `content/` at the default URLs while keeping
committed snapshots.

## Include generated API pages

Run your API generator for the release before `docs-kit version <id>`. The
snapshot copies `content/api-references/` and the API navigation with the guides.
Later generator runs update Next without changing the snapshot. See
[API documentation](../writing/api-reference.md) for output requirements.

This repository's `pnpm docs:snapshot` command generates the numeric release API
and creates a pending snapshot for the package version. Repository automation is
covered in the [contributor guide](https://github.com/pinanek/docs-kit/blob/main/CONTRIBUTING.md#releases).
