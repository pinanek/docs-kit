import { defineDocs } from "@pinanek/docs-kit";

export default defineDocs({
  name: "Field Notes",
  description: "A branding example with logos, a favicon, footer links, and a social image.",
  url: process.env.DOCS_SITE_URL ?? "http://localhost:3000",
  basePath: process.env.DOCS_BASE_PATH ?? "/",
  repository: "https://github.com/pinanek/docs-kit",
  logo: { light: "/logos/wordmark-light.svg", dark: "/logos/wordmark-dark.svg" },
  favicon: "/logos/icon.svg",
  copyright: "Field Notes — Docs Kit branding example",
  footerLinks: [
    { label: "Docs Kit", href: "https://docs-kit.pinanek.me/", icon: "BookOpen" },
    { label: "GitHub", href: "https://github.com/pinanek/docs-kit", icon: "github" },
  ],
  og: {
    title: "Keep your knowledge.",
    highlight: "Make it useful.",
    description: "An example of branding a Docs Kit documentation site.",
    footer: "Field Notes · Documentation",
  },
  imageAlt: "Field Notes — Keep your knowledge. Make it useful.",
  navigation: [
    {
      label: "Sample guides",
      items: [
        { label: "Overview", href: "/docs/" },
        { label: "Installation", href: "/docs/installation/" },
      ],
    },
  ],
  apiNavigation: [{ label: "Reference", items: [{ label: "Overview", href: "/api-references/" }] }],
});
