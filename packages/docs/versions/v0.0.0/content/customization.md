---
title: Customization
description: Add a custom homepage, Markdown components, and styles without managing framework setup.
---

# Customization

Add project-relative paths to `docs-kit.config.ts`:

```ts
homepage: "./homepage.tsx",
components: "./mdx-components.tsx",
styles: ["./theme.css"],
```

## Homepage

The homepage module exports a default React component. It replaces `/` inside the
shared site navigation and footer:

```tsx title="homepage.tsx"
import { Link } from "@pinanek/docs-kit/link";
import { Metadata } from "@pinanek/docs-kit/metadata";

export default function Homepage() {
  return (
    <article className="project-home">
      <Metadata title="My Project" path="/" />
      <h1>My Project</h1>
      <p>Read the guide to get started.</p>
      <Link to="/docs/">Documentation</Link>
    </article>
  );
}
```

Without a custom homepage, Docs Kit displays the documentation overview at `/`.
The `/docs/` route remains available in either case.

## Markdown components

Export a default component map to override selected Markdown elements:

```tsx title="mdx-components.tsx"
import type { MDXComponents } from "@pinanek/docs-kit";

export default {
  h2: (props) => <h2 {...props} className="guide-heading" />,
} satisfies MDXComponents;
```

The map is merged with the built-in components. Markdown anchors receive resolved
document URLs before being passed to a custom anchor component.

## Styles

Custom CSS loads after the built-in styles. Override semantic tokens to adjust
the site without copying its stylesheets:

```css title="theme.css"
:root {
  --c-accent: var(--c-cpn-teal);
}

.project-home {
  max-inline-size: 70ch;
  margin-inline: auto;
  padding: 3rem 1.5rem;
}
```

Other tokens include `--c-text`, `--c-bg`, `--font-sans`, and `--font-mono`.
Keep both light and dark themes readable when overriding colors.

## Shared building blocks

Custom components can import the package’s link, metadata, layout, and Markdown
entry points. Framework configuration and generated route files remain internal.
Run `docs-kit check` to check configuration and TypeScript component files.

## Runnable examples

The repository includes three examples:

- [Basic](https://github.com/pinanek/docs-kit/tree/main/examples/basic) runs the
  same source used by `docs-kit init`.
- [Branded](https://github.com/pinanek/docs-kit/tree/main/examples/branded) adds
  light and dark logos, a favicon, GitHub navigation, footer icons, and a social image.
- [Custom homepage](https://github.com/pinanek/docs-kit/tree/main/examples/custom-homepage)
  adds a React homepage, a Markdown heading override, and custom CSS.

From the repository root, run `pnpm build`, then
`pnpm --dir examples/branded dev` or `pnpm --dir examples/custom-homepage dev`.
Their sample Markdown is copied automatically from the basic example.
