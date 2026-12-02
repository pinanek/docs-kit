---
title: "Troubleshooting"
description: "Resolve setup, content, asset, and search problems with specific checks."
---

# Troubleshooting

Run the failing command from the directory containing `docskit.config.ts`.
Start with the matching symptom below, then rerun `pnpm check` and `pnpm build`
after fixing the source.

## The command opens package documentation instead of starting the site

In this repository, use `pnpm docs:dev`, with a colon. `pnpm docs dev` invokes
pnpm's built-in `docs` command. Inside your own docs project, use the starter's
`pnpm dev` script.

## The CLI cannot find docskit.config.ts

Check your current directory. From this repository's root, use the `docs:*`
scripts, such as `pnpm docs:check`. In a generated project, run commands from the
folder containing its config and `package.json`.

## The development port is occupied

Choose another port:

```sh
pnpm dev --port 3001
```

The CLI also accepts `PORT`. An explicit `--port` takes precedence. Stop an
existing development process with Ctrl+C before restarting it on the same port.

## A page is missing from the sidebar

Creating a file creates its route, but does not add a navigation entry. Check the
matching `navigation` or `apiNavigation` array. Use the public route in `href`,
such as `/docs/guides/setup/`, and create the matching content file.

If the build reports duplicate routes, look for both `guides.md` and
`guides/index.md`. Keep one source
for each route. See [Navigation and links](./writing/navigation-and-links.md).

## A Markdown page fails to build

Every page needs `title` and `description` in YAML frontmatter. Markdown pages
can include JSX such as code tabs. Check the source filename in the error.
For tab errors, verify that labels are nonempty and unique, and that `CodeTabs`
contains only `CodeTab` elements. Keep blank lines around fenced code.

## A logo or image is missing

Check both the file and its configured URL. `public/logos/logo.svg` is referenced
as `/logos/logo.svg`. Keep `public/` out of the URL and leave the deployment base
path out of individual asset paths.

For this repository's logos, edit `logos/` and run the normal docs dev or build
script so `prepare.mjs` refreshes `packages/docs/public/logos/`.

## The favicon does not follow the site's theme switch

The navbar logo follows the site's selected theme. Favicon variants follow the
browser's color scheme. Check both `light` and `dark` assets and the browser's
appearance setting. See [Branding](./customization/branding.md).

## Search is unavailable during development

Search needs a generated Pagefind index. Run `pnpm build`, then `pnpm preview` to
check the production index. After deployment, include the entire `dist/`
directory, including `pagefind/`.

The index includes guides and API pages. Custom homepage content is excluded.

## Links or assets break after subpath deployment

Set `DOCS_BASE_PATH` and `DOCS_SITE_URL` in the config and build with the host's
actual origin and path. Keep navigation links rooted at `/docs/` or
`/api-references/`; prefixing each entry by hand can add the base path twice.
Upload the whole build to that path and check a nested page directly. See
[Deployment](./publishing/deployment.md).

## An error mentions react-server or internal framework files

Use the public package entry points and start the site through the Docskit CLI.
Let it generate `.docskit/`; keep custom React components in your project and
select them through `docskit.config.ts`. Include the full command, terminal
error, Node version, and pnpm version when reporting a reproducible problem.
