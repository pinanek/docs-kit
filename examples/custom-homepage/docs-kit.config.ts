import { defineDocs } from "@pinanek/docs-kit";

export default defineDocs({
  name: "Project Handbook",
  description: "A custom homepage and Markdown components using Docs Kit’s shared design.",
  url: process.env.DOCS_SITE_URL ?? "http://localhost:3000",
  basePath: process.env.DOCS_BASE_PATH ?? "/",
  homepage: "./components/homepage.tsx",
  components: "./components/mdx-components.tsx",
  styles: ["./styles.css"],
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
