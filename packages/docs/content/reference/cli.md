---
title: CLI commands
description: Reference for scaffolding, development, builds, production preview, and type checking.
---

# CLI commands

Run commands from the directory containing `docs-kit.config.ts`.

| Command                     | Purpose                                                     |
| --------------------------- | ----------------------------------------------------------- |
| `docs-kit init [directory]` | Create a starter in an empty directory; defaults to `docs`  |
| `docs-kit version <id>`     | Create a pending snapshot of current content and navigation |
| `docs-kit promote <id>`     | Mark a snapshot published and make it latest stable         |
| `docs-kit dev`              | Start the development server                                |
| `docs-kit build`            | Compile pages, index search, and write `dist/`              |
| `docs-kit preview`          | Serve the last production build                             |
| `docs-kit check`            | Check configuration and TypeScript component files          |

`docs-kit start` is an alias for `preview`. Use `docs-kit --help` or `docs-kit -h`
for usage, and `docs-kit --version` or `docs-kit -v` for the package version.
Each command accepts `--help` and `-h`, for example `docs-kit dev -h`.
Help does not require a config file or create a generated application.

`version <id>` creates documentation snapshots; `--version` prints the Docs Kit
package version. See [Documentation versions](../publishing/versioning.md) for setup and routes.

## Server options

Development and preview default to port 3000. They accept `--host` and `--port`;
`-p` is the short form for the port:

```sh
pnpm dev --host 0.0.0.0 --port 3001
pnpm preview --port 3001
```

The `PORT` environment variable also sets the port. An explicit `--port` takes
precedence. Ports must be integers between 1 and 65535.
Unknown commands, unsupported options, and invalid arguments exit with status 1.

## Build-time settings

| Variable         | Purpose                                            |
| ---------------- | -------------------------------------------------- |
| `DOCS_SITE_URL`  | Public origin used by the site configuration       |
| `DOCS_BASE_PATH` | Deployment pathname used by the site configuration |

Use the supported variables in `docs-kit.config.ts`, as shown in
[configuration](./configuration.md). The CLI reads `.env` and `.env.local`.

## Check and build

`check` validates configuration and TypeScript components. `build` also validates
Markdown frontmatter, route uniqueness, and code-tab structure while rendering
the content. Run both before publishing changes.

The generated application is stored under `.docs-kit/`. Do not edit it; configure
your project through `docs-kit.config.ts` and its explicit extension options.

## Interrupt a command

Ctrl+C stops the running tool. The CLI exits without a failure message for
SIGINT or SIGTERM, using status 130 or 143 respectively. Other tool failures keep
their error message and stop the command.
