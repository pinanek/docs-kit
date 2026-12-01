import { defineDocs } from "@pinanek/docskit";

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
  apiNavigation: [{ label: "Reference", items: [{ label: "Overview", href: "/api-references/" }] }],
});
