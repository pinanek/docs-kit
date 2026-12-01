# Examples

Run these projects from this checkout with pnpm. Build the library once with
`pnpm build`, then choose an example:

| Example           | Demonstrates                                                              | Start                                     |
| ----------------- | ------------------------------------------------------------------------- | ----------------------------------------- |
| `basic`           | The unchanged `docs-kit init` scaffold                                    | `pnpm --dir examples/basic dev`           |
| `branded`         | Light/dark logos, favicon, GitHub navbar link, footer icons, and OG image | `pnpm --dir examples/branded dev`         |
| `custom-homepage` | React homepage, MDX component overrides, and custom CSS                   | `pnpm --dir examples/custom-homepage dev` |

Each starts at `http://localhost:3000`. Run one at a time, or append `--port 3001`
to use another port. Replace `dev` with `check`, `build`, or `preview` for the other
commands. Search requires a production build.

From the repository root, `pnpm examples:check` checks every example and
`pnpm examples:build` builds every example. These commands also build the library.
Set `DOCS_BASE_PATH=/demo/` to try deployment under a subpath.

## Shared sample content

`examples/basic/` is the source for `docs-kit init`. The CLI copies its config,
content, and public assets, then replaces the workspace dependency with the
package version. Local dependencies and generated output are excluded.
The library build stages these files in `packages/docs-kit/dist/scaffold/` for
the published package; edit this example to change the scaffold.

The branded and custom-homepage commands run `scripts/prepare-examples.mjs` to copy
the basic example’s sample `content/`. These generated copies are ignored by Git;
edit `examples/basic/content/` to change them. `pnpm examples:prepare` refreshes
the shared content without starting a server.

The other examples keep their own config, components, styles, and assets. Their
workspace manifests use the local package and are not part of the published
scaffold. To use one outside this checkout, copy it after preparation, replace
`workspace:*` with a published version or tarball, and remove the preparation
step from its package scripts. The package has not been published yet.
