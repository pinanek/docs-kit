# Contributing

Run workspace commands from the repository root. Use Node 26 and pnpm 12.23.0.
The published package is `packages/docskit/`; `packages/docs/` and `examples/`
consume that package through the pnpm workspace.

## Setup

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm docs:dev
```

Open `http://localhost:3000`. Use `pnpm docs:dev`, with a colon; `pnpm docs dev`
invokes pnpm's built-in package documentation command.

The dev server starts with the current docs. It builds each archived version
the first time you open it during that session.

## Checks

| Command               | Purpose                                                          |
| --------------------- | ---------------------------------------------------------------- |
| `pnpm test`           | Build the library and run its existing tests                     |
| `pnpm check`          | Check library TypeScript                                         |
| `pnpm lint`           | Run Oxlint                                                       |
| `pnpm fmt-check`      | Check formatting                                                 |
| `pnpm fmt`            | Format source files                                              |
| `pnpm docs:check`     | Build the library, generate API pages, and check docs components |
| `pnpm docs:build`     | Build the library and the static documentation site              |
| `pnpm docs:preview`   | Serve the last docs build                                        |
| `pnpm examples:check` | Build the library and check the examples                         |
| `pnpm examples:build` | Build every example                                              |
| `pnpm pack:lib`       | Build and pack the installable library tarball                   |

Only add tests when explicitly requested, as specified in `AGENTS.md`. Run the
existing checks relevant to your change. Markdown examples and React components
need a docs build as well as the TypeScript check.

## Documentation

Edit current guides under `packages/docs/content/` and their sidebar order in
`packages/docs/docskit.config.ts`. Group task guides separately from lookup
reference pages. Give each page a title and description, name the files readers
should edit, and show the result of a command or example when it helps them check
that they completed the task.

The old root guide URLs contain short links to the reorganized guides. Keep new
links pointed at the detailed pages. Published snapshots under
`packages/docs/versions/` retain their own content and navigation.

`pnpm docs:api` generates the current API reference and its navigation module.
Those files are ignored by Git. Edit the package's public TypeScript source and
`packages/docs/generate-api.mjs` instead of editing generated output. The docs
workspace regenerates the API before dev, check, and build.

Edit logo originals under `logos/`. The docs preparation script copies them into
`packages/docs/public/logos/`. Generated `.docskit/` and `dist/` directories are
working files and build output.

## Examples

`examples/basic/` supplies the CLI starter and the shared example content.
Branded and custom-homepage examples add their own configuration, components,
and assets. Their preparation script copies content from the basic example.

```sh
pnpm build
pnpm --dir examples/branded dev
```

Use `pnpm --dir examples/custom-homepage dev` to inspect the homepage and component
overrides. When the basic starter changes, run the example checks and builds.

## Releases

Docskit starts at `0.0.0`. Release Please manages version bumps, the package
changelog, release pull requests, and GitHub releases for `packages/docskit/`.
The first release is `0.1.0`. Before 1.0, `fix:` bumps the patch version and
`feat:` or a breaking change bumps the minor version. The `initial-version`
setting applies only before the first release; it does not pin later releases.
Set an explicit release version when you decide to publish 1.0.

### Release pull requests

The Release Please workflow (`release-please.yml`) runs on pushes to `main` and
can also be started manually on `main`. When Release Please opens or updates a
release PR, a second job checks out its branch, generates the API reference, and
snapshots the documentation using the proposed package version. It validates the
docs build before committing the snapshot back to that PR.

Review the package version, changelog, and documentation snapshot together, then
merge the PR to release. Release Please creates the GitHub release and explicitly
dispatches the separate Release workflow (`release.yml`) with its tag.
The Release workflow publishes the package to npm and attaches
both the package tarball and static documentation archive to the GitHub release.
After npm publication succeeds, the workflow promotes the snapshot to latest
stable and commits the publication manifest to `main`. It then rebuilds and
attaches the documentation artifact. The final job calls the Cloudflare Pages
workflow to deploy the documentation with the promoted stable version.

The Release workflow also accepts GitHub release `published` events. To publish
an existing GitHub release manually, select **Actions → Release → Run workflow**,
choose `main`, and enter its tag, such as `v0.1.0`. The workflow checks out that
tag and verifies its package version and documentation snapshot. Draft releases
are rejected. To prepare or update a release PR, run **Release Please** instead.

Pending snapshots can be regenerated only on Release Please branches and only
when their release tag does not exist. Published or tagged snapshots remain
frozen. Pending snapshots stay out of public builds and the version selector.

### Repository setup

- In Settings → Actions → General → Workflow permissions, enable
  **Allow GitHub Actions to create and approve pull requests**.
  Release Please uses the built-in `GITHUB_TOKEN`, so PRs are created by
  `github-actions[bot]`; no personal access token is used.
- Bot-generated pushes do not start push workflows, and bot-created PR workflow
  runs require approval. After preparing a release snapshot, the workflow
  explicitly dispatches `Check` on the release branch using `GITHUB_TOKEN`.
  It also dispatches `Release` after creating a GitHub release because release
  events generated with `GITHUB_TOKEN` do not start another workflow.
  See [GitHub's workflow-trigger rules](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow).
- Allow the release workflow to push the publication manifest to `main`. If branch
  protection restricts pushes, grant the release bot the required access.
- Create the GitHub environment `npm`. In the npm settings for `@pinanek/docskit`,
  configure a GitHub Actions trusted publisher with owner `pinanek`, repository
  `docskit`, workflow filename `release.yml`, and environment `npm`. Allow direct
  `npm publish`. The publishing job uses `id-token: write` for OIDC authentication;
  an `NPM_TOKEN` secret is no longer required. The job uses Node 26 with
  package-manager caching disabled. See [npm's trusted publishing guide](https://docs.npmjs.com/trusted-publishers/).

The workflow verifies that the tag, package version, and documentation snapshot
agree before publishing. Nothing is published by local build or snapshot commands.

### Generated API reference

```sh
pnpm docs:api
```

This uses [TypeDoc](https://typedoc.org/) and
[typedoc-plugin-markdown](https://github.com/typedoc2md/typedoc-plugin-markdown)
to document the public configuration, content, layout, document, link, metadata,
and Markdown entry points. Internal framework modules are excluded.

Current reference pages are generated under `packages/docs/content/api-references/`.
Live pages and navigation are labeled **Next (unreleased)**. Snapshot generation
uses the docs workspace generator's `--release` flag to capture the numeric
package version. Dev, check, build, and snapshot commands regenerate these files
automatically. The current generated files are ignored by Git; release snapshots include full copies
of the API reference and its navigation.

Public JavaScript and type entry points live in `packages/docskit/src/public/`.
TypeDoc reads the public entry points from the package export map. The generated
runtime has separate internal entry points.

The library and CLI use TypeScript 7.0. TypeDoc uses a separate TypeScript 6
development dependency because it requires that compiler’s JavaScript API.

### Create a local snapshot

After updating the package version, run:

```sh
pnpm docs:snapshot
node scripts/verify-release.mjs
pnpm docs:build
```

For version `0.0.0`, this creates `packages/docs/versions/v0.0.0/`. Commit the
snapshot and `versions.json`. It starts pending; creating a snapshot does not
claim that the package is published. After publication, the workflow runs
`docskit promote v0.0.0`. Latest stable uses `/docs/` and `/api-references/`,
Next uses `/next/`, and archive URLs use docs lines such as `/v/0.0/` or `/v/1/`.
The selector adds a line for each 0.x minor release, then each major release from
1.0 onward. Patch releases update the existing line through a new immutable
release snapshot.
See [Documentation versions](https://docskit.pinanek.me/docs/publishing/versioning/) for the shared routing behavior.

## Cloudflare Pages

`.github/workflows/deploy-docs.yml` builds and deploys this site's static output.
It runs after successful `Check` workflows for pushes to `main`, after successful
package publication through the Release workflow, or manually from `main`.
It checks out the latest `main`, including publication-state commits made with
`GITHUB_TOKEN`, so bot commits do not need to trigger another push workflow.
A completed check for an older main commit is skipped if `main` has advanced.
Deployments share a concurrency group and finish one at a time.

Create a Cloudflare Pages project named `docskit` with production branch `main`.
Use a Direct Upload project for this workflow. Configure the custom domain
`docskit.pinanek.me` on that project. If a Git-integrated project already exists,
disable its automatic builds when using Actions to avoid duplicate deployments.

Set these GitHub repository secrets:

| Secret                  | Value                                                         |
| ----------------------- | ------------------------------------------------------------- |
| `CLOUDFLARE_ACCOUNT_ID` | Account containing the Pages project                          |
| `CLOUDFLARE_API_TOKEN`  | Token with Account → Cloudflare Pages → Edit for that account |

If the project has a different name, set the repository variable
`CLOUDFLARE_PAGES_PROJECT`. It defaults to `docskit`. The workflow records its
result in the `pages` GitHub environment. Repository secrets are used
by both automatic deployments and the reusable workflow called after a release.

Actions runs `pnpm docs:check`, builds `packages/docs/dist/` with the public origin
`https://docskit.pinanek.me` and base path `/`, then uploads the complete directory
with `npx --yes wrangler@4 pages deploy`, following Comfit's deployment workflow.
Builds and project dependencies use pnpm. The deploy command downloads Wrangler
into npm's temporary execution cache, so it does not add dependencies to this
workspace or use pnpm's build-script approval flow. The uploaded site includes
Next, published snapshots, search indexes, and social images.

See [Cloudflare's GitHub Actions guide](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)
and [Comfit's Pages workflow](https://github.com/pinanek/comfit/blob/main/.github/workflows/deploy-pages.yml).

## Dependency updates

`.github/dependabot.yml` checks the pnpm workspace and GitHub Actions each Monday
at 09:00 Asia/Tokyo. pnpm uses Dependabot's `npm` ecosystem. Minor and patch
updates are grouped for React, other production dependencies, development tools,
and Actions. Major updates remain separate pull requests.

TypeScript updates are limited to patches to retain the library's 7.0 line and
TypeDoc's separate 6.0 compiler. Dependency updates run the normal pull-request
checks; the configuration does not enable automatic merging.

See [Dependabot's configuration reference](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference).
