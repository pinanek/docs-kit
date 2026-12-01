---
title: Configuration
description: Configure branding, navigation, metadata, and deployment paths in docs-kit.config.ts.
---

# Configuration

Export your site configuration from `docs-kit.config.ts`:

```ts title="docs-kit.config.ts"
import { defineDocs } from "@pinanek/docs-kit";

export default defineDocs({
  name: "My Project",
  description: "Documentation for My Project.",
  url: process.env.DOCS_SITE_URL ?? "http://localhost:3000",
  basePath: process.env.DOCS_BASE_PATH ?? "/",
  navigation: [
    {
      label: "Start here",
      items: [
        { label: "Overview", href: "/docs/" },
        { label: "Installation", href: "/docs/installation/" },
      ],
    },
  ],
});
```

## Site settings

| Setting                | Purpose                                                        |
| ---------------------- | -------------------------------------------------------------- |
| `name`                 | Site name; required                                            |
| `description`          | Default page description; required                             |
| `url`                  | Public origin for canonical and social URLs; required          |
| `navigation`           | Sidebar groups and links; required                             |
| `title`                | Default page title; defaults to `name`                         |
| `basePath`             | Deployment pathname; defaults to `/`                           |
| `lang`                 | HTML language; defaults to `en`                                |
| `repository`           | Repository URL for the GitHub link                             |
| `logo`, `favicon`      | Asset paths under `public/`                                    |
| `image`, `imageAlt`    | Social image path and description                              |
| `og`                   | Generated social image settings, or `false` to disable         |
| `versioning`           | Optional snapshot versioning with a configurable current label |
| `copyright`            | Footer text                                                    |
| `links`, `footerLinks` | Top navigation and footer links                                |
| `apiNavigation`        | API sidebar groups; enables the default API tab                |

Use paths such as `/docs/installation/` for pages. Keep the deployment base path
out of navigation entries; Docs Kit adds it. Asset paths retain their extensions.

## Logos and favicons

Put your image files in the docs project’s `public/` directory. For example:

```text
docs/
  public/
    logos/
      logo-light.svg
      logo-dark.svg
      icon-light.svg
      icon-dark.svg
```

Configure public URLs, relative to the site root:

```ts
logo: {
  light: "/logos/logo-light.svg",
  dark: "/logos/logo-dark.svg",
},
favicon: {
  light: "/logos/icon-light.svg",
  dark: "/logos/icon-dark.svg",
},
```

The navbar logo follows the site’s selected theme. Favicon variants follow the
browser’s color scheme. Docs Kit adds the deployment base path to both.

If one image works in both themes, use a string:

```ts
logo: "/logos/logo.svg",
favicon: "/favicon.svg",
```

This site keeps its original SVGs in the repository’s `logos/` directory.
`packages/docs/prepare.mjs` copies them into `packages/docs/public/logos/` before dev and build.
The copied files are ignored by version control; edit the originals in `logos/`.
The actual configuration is in `packages/docs/docs-kit.config.ts`.

## Social images

Docs Kit generates a static 1200 × 630 PNG at `/og.png` by default and uses it in
Open Graph and Twitter metadata. It uses the site title, description, public host,
and the local light logo when available. The light palette and bundled Hanken
Grotesk font keep the image consistent and avoid font downloads during builds.

Customize the text in `docs-kit.config.ts`:

```ts
og: {
  title: "Your docs.",
  highlight: "One package.",
  description: "Markdown, search, and a complete reading experience.",
  footer: "Markdown · Search · Static output",
},
imageAlt: "Docs Kit — Your docs. One package.",
```

`highlight` is an optional second headline line in the accent color. Keep headline
lines short. `og.logo` can select a different local public asset, such as
`"/logos/social-logo.svg"`; set it to `false` to omit the logo. SVG, PNG, JPEG, and
WebP assets are supported. Remote navbar logos are omitted from generated cards.

The image is available during development and written to `dist/og.png` during
build. Deployment base paths are added to its metadata URL automatically.

To provide your own image, put it in `public/` and configure:

```ts
image: "/social-cover.png",
imageAlt: "My Project documentation",
```

A custom `image` overrides automatic generation. To disable generation without
providing an image, set `og: false`. Metadata then uses Twitter’s summary card.

## Footer

Set the copyright text and footer links in `docs-kit.config.ts`:

```ts
copyright: "© 2026 Your name",
footerLinks: [
  { label: "Logos", href: "/docs/configuration/#logos-and-favicons", icon: "Images" },
  { label: "License", href: "https://github.com/your-org/your-repo/blob/main/LICENSE", icon: "Scale" },
  { label: "GitHub", href: "https://github.com/your-org/your-repo", icon: "github" },
],
```

Copyright appears on the left and links on the right. The optional `icon` field
is a Lucide export name string, such as `"Images"`, `"Scale"`, or `"ExternalLink"`.
Names are case-sensitive. The string `"github"` selects Docs Kit’s custom GitHub
SVG, since Lucide does not include brand icons. The `label` supplies the accessible
name and tooltip. Omit `icon` to display the label as a text link. Local URLs receive
the configured deployment base path.

This site’s footer links to the repository’s logos, MIT license, and GitHub page.

## Nested navigation

Each group has a `label` and an `items` array. An item can be a link with a `label`
and `href`, or another group. Previous/next navigation follows the flattened order
of the current documentation section.

## Environment variables

`DOCS_SITE_URL` and `DOCS_BASE_PATH` are supported build-time variables. The CLI
also reads `.env` and `.env.local` from the docs project.

> [!IMPORTANT]
> Configuration is shared by server and client. Keep it declarative and free of
> secrets, server-only imports, or arbitrary environment-variable access.

For custom pages, Markdown components, and CSS, see [customization](./customization.md).
