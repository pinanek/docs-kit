---
title: "Pages"
description: "Add standalone React pages and a custom homepage with shared navigation, themes, and metadata."
---

# Pages

Use React components for pages such as `/about/`, `/logos/`, or a custom homepage.
Docskit wraps them in the shared navbar and footer and applies the site's theme.
You control the content and layout between them.

Write guides in `content/` when they belong in the documentation sidebar and
search. Use `pages` for standalone routes and `homepage` to replace `/`.

## Add a page

Create `components/about.tsx` in your docs project. Each page module must export
a default React component:

```tsx title="components/about.tsx"
import { Link } from "@pinanek/docskit/link";
import { Metadata } from "@pinanek/docskit/metadata";

export default function AboutPage() {
  return (
    <article className="project-page">
      <Metadata title="About" description="Learn about this project." path="/about/" />
      <h1>About</h1>
      <p>Read the documentation to get started with the project.</p>
      <Link to="/docs/">Documentation</Link>
    </article>
  );
}
```

Register the route in `docskit.config.ts`:

```ts title="docskit.config.ts"
pages: {
  "/about/": "./components/about.tsx",
},
```

Module paths are relative to the docs project. The component above renders at
`/about/`, outside the documentation sidebar layout.

Routes start and end with `/`. Each segment uses lowercase letters, numbers,
and hyphens. Nested routes such as `/about/team/` work too. The homepage,
documentation, API reference, and version routes are reserved; use `homepage`
for `/` and `content/` for documentation pages.

Restart `pnpm dev` after adding or removing routes so Docskit can regenerate
the page files.

## Replace the homepage

Without a custom component, `/` renders the documentation overview. To replace
it, create `components/homepage.tsx` with a default React component, then select
it separately from `pages`:

```ts title="docskit.config.ts"
homepage: "./components/homepage.tsx",
pages: {
  "/about/": "./components/about.tsx",
},
```

Use the same component structure as the About page, with `Metadata` pointing to
`path="/"`. The documentation overview remains available at `/docs/`.

For a complete implementation, see the
[custom homepage example](https://github.com/pinanek/docskit/tree/main/examples/custom-homepage)
or this site's
[`components/homepage.tsx`](https://github.com/pinanek/docskit/blob/main/packages/docs/components/homepage.tsx).

## Add navigation links

Registering a route does not add it to the navbar or footer. Set `links` to
choose the navbar links:

```ts
links: [
  { label: "Documentation", href: "/docs/" },
  { label: "About", href: "/about/" },
],
```

For a logo download page registered at `/logos/`, add a footer link:

```ts
footerLinks: [{ label: "Logos", href: "/logos/", icon: "Images" }],
```

Inside a React page, use the package's `Link` for internal navigation. It works
with the configured deployment base path. See
[Navigation and links](../writing/navigation-and-links.md) for more examples.

## Set metadata

Include `Metadata` in each page with its title, description, and route. It
generates the document title, canonical URL, and social metadata. Omitted values
fall back to the site settings.

Pass the route without the deployment base path, such as `path="/about/"`.
Docskit adds `basePath` when building the URL.

## Style the page

Add a stylesheet to the config:

```ts title="docskit.config.ts"
styles: ["./styles/pages.css"],
```

Create the selected file and scope its rules to your page's class:

```css title="styles/pages.css"
.project-page {
  max-inline-size: 70ch;
  margin-inline: auto;
  padding: 3rem 1.5rem;
}
```

Custom styles load after the built-in styles. Use the theme tokens described in
[Components and styles](./components-and-styles.md) for colors and typography.

This site's [Logos page](/logos/) uses
[`components/logos.tsx`](https://github.com/pinanek/docskit/blob/main/packages/docs/components/logos.tsx)
and a stylesheet to show light and dark previews with SVG download links.

## Build and check

From your docs project, run `pnpm check` to check the components and config.
Start `pnpm dev` and open each route. Check navigation, both themes, and narrow
screens. Run `pnpm build` and `pnpm preview` to inspect the static output before
deployment.

The homepage and standalone pages are shared across documentation versions.
Next and archive routes redirect to the shared pages under the site's main base
path. Standalone pages are built as static HTML and are not included in
documentation search.
