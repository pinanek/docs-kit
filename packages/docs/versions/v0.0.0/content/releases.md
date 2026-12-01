---
title: Releases
description: Release Please automation, generated API documentation, version snapshots, and npm publication.
---

# Releases

Docs Kit starts at `0.0.0`. Release Please manages version bumps, the package
changelog, release pull requests, and GitHub releases for `packages/docs-kit/`.
Use Conventional Commits such as `fix:`, `feat:`, and `feat!:`.

## Release pull requests

The Release workflow runs on `main`. When Release Please opens or updates a
release PR, a second job checks out its branch, generates the API reference, and
snapshots the documentation using the proposed package version. It validates the
docs build before committing the snapshot back to that PR.

Review the package version, changelog, and documentation snapshot together, then
merge the PR to release. The workflow publishes the package to npm and attaches
both the package tarball and static documentation archive to the GitHub release.
It does not deploy the documentation site to hosting.

Pending snapshots can be regenerated only on Release Please branches and only
when their release tag does not exist. Tagged snapshots remain frozen.

## Repository setup

- Enable GitHub Actions to create pull requests in repository settings.
- For normal PR checks to run automatically on bot-created PRs, configure
  `RELEASE_PLEASE_TOKEN` with a GitHub App or personal access token that can create
  PRs and update repository contents. The workflow otherwise uses `GITHUB_TOKEN`;
  its generated PR events do not start other workflows automatically.
- Configure an npm trusted publisher for repository `pinanek/docs-kit`, workflow
  `release.yml`. The publish job requests an OIDC token and provenance.
  A repository `NPM_TOKEN` secret can authenticate publication when trusted
  publishing is not configured, including the first publication.

The workflow verifies that the tag, package version, and documentation snapshot
agree before publishing. Nothing is published by local build or snapshot commands.

## Generated API reference

```sh
pnpm docs:api
```

This uses [TypeDoc](https://typedoc.org/) and
[typedoc-plugin-markdown](https://github.com/typedoc2md/typedoc-plugin-markdown)
to document the public configuration, content, layout, document, link, metadata,
and Markdown entry points. Internal framework modules are excluded.

Current reference pages are generated under `packages/docs/content/api-references/`.
Their frontmatter and navigation are generated with the package version. Dev,
check, build, and snapshot commands regenerate these files automatically. The
current generated files are ignored by Git; release snapshots include full copies
of the API reference and its navigation.

The library and CLI use TypeScript 7.0. TypeDoc uses a separate TypeScript 6
development dependency because it requires that compiler’s JavaScript API.

## Create a local snapshot

After updating the package version, run:

```sh
pnpm docs:snapshot
node scripts/verify-release.mjs
pnpm docs:build
```

For version `0.0.0`, this creates `packages/docs/versions/v0.0.0/`. Commit the
snapshot and `versions.json`. Published routes include
`/v/v0.0.0/api-references/` and `/v/v0.0.0/docs/` alongside current documentation.
See [Documentation versions](./versioning.md) for the shared routing behavior.
