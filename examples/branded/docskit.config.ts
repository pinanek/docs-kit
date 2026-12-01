import { defineDocs } from "@pinanek/docskit";

export default defineDocs({
  name: "Field Notes",
  description: "A branding example with logos, a favicon, footer links, and a social image.",
  url: process.env.DOCS_SITE_URL ?? "http://localhost:3000",
  basePath: process.env.DOCS_BASE_PATH ?? "/",
  repository: "https://github.com/pinanek/docskit",
  logo: { light: "/logos/wordmark-light.svg", dark: "/logos/wordmark-dark.svg" },
  favicon: "/logos/icon.svg",
  copyright: "Field Notes — Docskit branding example",
  footerLinks: [
    { label: "Docskit", href: "https://docskit.pinanek.me/", icon: "BookOpen" },
    { label: "GitHub", href: "https://github.com/pinanek/docskit", icon: "github" },
  ],
  og: {
    title: "Keep your knowledge.",
    highlight: "Make it useful.",
    description: "An example of branding a Docskit documentation site.",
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
