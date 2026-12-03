# Maintaining Docskit

For local setup, checks, and pull requests, see the [contributor guide](../CONTRIBUTING.md).

## Releases

Release Please manages versions, changelogs, release pull requests, and GitHub
releases for `packages/docskit/`. Before 1.0, `fix:` bumps the patch version and
`feat:` or a breaking change bumps the minor version. The `initial-version`
setting applies only before the first release.
Set an explicit release version when you decide to publish 1.0.

### Release pull requests

The Release Please workflow (`release-please.yml`) runs on pushes to `main` and
can also be started manually on `main`. It dispatches the normal checks for the
release PR. Once the PR is merged, Release Please tags the release, creates the
GitHub release, and explicitly dispatches `release.yml` with that tag.

The Release workflow checks out the tag, verifies the package and generated API
reference agree with it, and builds a single docs site. After publishing the
package to npm, it attaches the package tarball and the static site to the GitHub
release. For stable releases, the Deploy docs workflow uploads that same site to
Cloudflare Pages. Prereleases retain their artifacts on GitHub.

The Release workflow also accepts GitHub release `published` events. To publish
an existing GitHub release manually, select **Actions → Release → Run workflow**,
choose `main`, and enter its tag, such as `v0.3.0`. Draft releases are rejected.
To prepare or update a release PR, run **Release Please** instead.

### Repository setup

- In Settings → Actions → General → Workflow permissions, enable
  **Allow GitHub Actions to create and approve pull requests**.
  Release Please uses the built-in `GITHUB_TOKEN`, so PRs are created by
  `github-actions[bot]`; no personal access token is used.
- Bot-generated pushes do not start push workflows, and bot-created PR workflow
  runs require approval. The workflow explicitly dispatches `Check` on the
  release branch using `GITHUB_TOKEN`.
  It also dispatches `Release` after creating a GitHub release because release
  events generated with `GITHUB_TOKEN` do not start another workflow.
  See [GitHub's workflow-trigger rules](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow).
- Create the GitHub environment `npm`. In the npm settings for `@pinanek/docskit`,
  configure a GitHub Actions trusted publisher with owner `pinanek`, repository
  `docskit`, workflow filename `release.yml`, and environment `npm`. Allow direct
  `npm publish`. The publishing job uses Node 26 with package-manager caching
  disabled and authenticates through OIDC with `id-token: write`. See [npm's trusted publishing guide](https://docs.npmjs.com/trusted-publishers/).

To verify a release build locally, run `pnpm docs:build:release` followed by
`node scripts/verify-release.mjs`.

## Cloudflare Pages

The production site uses the stable release artifact for `/docs/` and
`/api-references/`. Checks on `main` build the current docs without deploying
them. Documentation fixes on `main` go live with the next release.
To redeploy a published build, run **Actions → Deploy docs → Run workflow**
from `main` and enter a stable tag with a single-site documentation artifact.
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

The Release workflow builds the site with public origin
`https://docskit.pinanek.me` and base path `/`. Deploy docs downloads the
`docskit-docs-<version>.tgz` asset and uploads its contents with Wrangler.
Cloudflare Pages reads `packages/docs/public/_redirects` from the artifact to
route old version URLs to the corresponding GitHub releases.

See [Cloudflare's GitHub Actions guide](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)
and [Comfit's Pages workflow](https://github.com/pinanek/comfit/blob/main/.github/workflows/deploy-pages.yml).

## Dependency updates

`.github/dependabot.yml` checks the pnpm workspace and GitHub Actions each Monday
at 09:00 Asia/Tokyo. pnpm uses Dependabot's `npm` ecosystem. Minor and patch
updates are grouped for Solid, other production dependencies, development tools,
and Actions. Major updates remain separate pull requests.

TypeScript updates are limited to patches to retain the library's 7.0 line and
TypeDoc's separate 6.0 compiler. Dependency updates run the normal pull-request
checks; the configuration does not enable automatic merging.

See [Dependabot's configuration reference](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference).
