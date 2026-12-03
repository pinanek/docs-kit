# Contributing to Docskit

## Report a bug or propose a change

Search [existing issues](https://github.com/pinanek/docskit/issues) before opening
one. For a bug, include the Docskit, Node, and pnpm versions, the steps to
reproduce it, and the expected and actual results. A small example project or
the relevant config and Markdown usually makes a docs bug easier to reproduce.

For a new feature or a public API change, open an issue first and describe the
use case. Small fixes such as typos and broken links can go straight to a pull
request.

## Set up the workspace

Use Node 26 and pnpm 12.23.0. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm docs:dev
```

Open `http://localhost:3000`. The `docs:dev` script builds the library and starts
the docs site. Use the colon in the command name to select the workspace script.

## Find the files to edit

| If you are changing           | Start here                                                                                                              |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| The library or CLI            | [packages/docskit](packages/docskit/)                                                                                   |
| Public imports                | [packages/docskit/src/public](packages/docskit/src/public/) and the [package export map](packages/docskit/package.json) |
| Guides or sidebar order       | [packages/docs/content](packages/docs/content/) and [docskit.config.ts](packages/docs/docskit.config.ts)                |
| The CLI starter               | [examples/basic](examples/basic/)                                                                                       |
| Branding or a custom homepage | [examples/branded](examples/branded/) or [examples/custom-homepage](examples/custom-homepage/)                          |

Keep guide links pointed at the detailed pages under `packages/docs/content/`.
Give new pages a title and description. In a how-to guide, name the files to edit
and show what a successful command produces when that helps readers check their work.

The docs site generates its API reference and navigation with TypeDoc from the
package export map. To update them, edit the public TypeScript source or
[the generator](packages/docs/generate-api.mjs), then run `pnpm docs:api`.
Edit logo originals in [logos](logos/). The docs build copies them to its public
directory. Commit source files and leave generated API pages, `.docskit/`, and
`dist/` out of the pull request.

The branded and custom-homepage examples reuse content from the basic example.
To inspect either, build the library first.

```sh
pnpm build
pnpm --dir examples/branded dev
```

## Run checks

Choose the checks that match the change. Follow [AGENTS.md](AGENTS.md) for the
repository's rule on adding tests.

| Change                                               | Run from the repository root                    |
| ---------------------------------------------------- | ----------------------------------------------- |
| Library or CLI code                                  | `pnpm test` and `pnpm check`                    |
| Docs content, Markdown examples, or Solid components | `pnpm docs:check` and `pnpm docs:build`         |
| Examples or the CLI starter                          | `pnpm examples:check` and `pnpm examples:build` |
| Package files or export map                          | `pnpm pack:lib`                                 |
| Lint and formatting                                  | `pnpm lint` and `pnpm fmt-check`                |

Use `pnpm fmt` to apply formatting. Use `pnpm docs:preview` to inspect the last
docs build. The [Check workflow](.github/workflows/check.yml) lists the full CI
suite, including a subpath deployment build and a test of the packed CLI starter.

## Open a pull request

Open the PR against `main`. Explain the problem, what the change does, and which
checks you ran. Link the relevant issue if there is one. Include screenshots for
visible changes. Keep unrelated changes in separate PRs.

## Releases

Release Please prepares the package release. The production docs are built from
the stable release tag. See the [release workflow and local release checks](.github/MAINTAINERS.md#releases).

## Cloudflare Pages

Normal CI builds verify the docs. Production deploys the docs artifact after a
stable release. See the [deployment and redeploy instructions](.github/MAINTAINERS.md#cloudflare-pages).
