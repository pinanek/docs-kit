import { defineDocs } from "@pinanek/docskit";
import apiNavigation from "./.generated/api-navigation";

export default defineDocs({
  name: "Docskit",
  repository: "https://github.com/pinanek/docskit",
  editLink: {
    pattern: "https://github.com/pinanek/docskit/edit/main/packages/docs/content/:path",
  },
  copyright: "© 2026 Docskit contributors",
  footerLinks: [
    { label: "Logos", href: "/logos/", icon: "Images" },
    {
      label: "MIT License",
      href: "https://github.com/pinanek/docskit/blob/main/LICENSE",
      icon: "Scale",
    },
    { label: "GitHub", href: "https://github.com/pinanek/docskit", icon: "github" },
  ],
  logo: {
    light: "/logos/docskit-logo-light.svg",
    dark: "/logos/docskit-logo-dark.svg",
  },
  favicon: {
    light: "/logos/docskit-icon-light.svg",
    dark: "/logos/docskit-icon-dark.svg",
  },
  description:
    "Build opinionated static documentation sites with Markdown, search, and versioning.",
  url: process.env.DOCS_SITE_URL ?? "https://docskit.pinanek.me/",
  basePath: process.env.DOCS_BASE_PATH ?? "/",
  homepage: "./components/homepage.tsx",
  pages: { "/logos/": "./components/logos.tsx" },
  styles: ["./components/logos.css"],
  versioning: { currentLabel: "Next (unreleased)", defaultVersion: "latest" },
  apiNavigation,
  og: {
    title: "Your docs.",
    highlight: "One package.",
    description:
      "Build opinionated static documentation sites with Markdown, search, and versioning.",
    footer: "Markdown · Search · Static output",
  },
  navigation: [
    {
      label: "Getting started",
      items: [
        {
          label: "Overview",
          href: "/docs/",
        },
        {
          label: "Installation",
          href: "/docs/getting-started/installation/",
        },
        {
          label: "Project structure",
          href: "/docs/getting-started/project-structure/",
        },
        {
          label: "Your first page",
          href: "/docs/getting-started/first-page/",
        },
      ],
    },
    {
      label: "Writing content",
      items: [
        {
          label: "Markdown",
          href: "/docs/writing/markdown/",
        },
        {
          label: "Code blocks",
          href: "/docs/writing/code-blocks/",
        },
        {
          label: "Navigation and links",
          href: "/docs/writing/navigation-and-links/",
        },
        {
          label: "API documentation",
          href: "/docs/writing/api-reference/",
        },
      ],
    },
    {
      label: "Customization",
      items: [
        {
          label: "Branding",
          href: "/docs/customization/branding/",
        },
        {
          label: "Pages",
          href: "/docs/customization/pages/",
        },
        {
          label: "Components and styles",
          href: "/docs/customization/components-and-styles/",
        },
        {
          label: "Social images",
          href: "/docs/customization/social-images/",
        },
      ],
    },
    {
      label: "Publishing",
      items: [
        {
          label: "Deployment",
          href: "/docs/publishing/deployment/",
        },
        {
          label: "Versioning",
          href: "/docs/publishing/versioning/",
        },
        {
          label: "Discovery and sharing",
          href: "/docs/publishing/discovery-and-sharing/",
        },
      ],
    },
    {
      label: "Reference",
      items: [
        {
          label: "Configuration",
          href: "/docs/reference/configuration/",
        },
        {
          label: "CLI commands",
          href: "/docs/reference/cli/",
        },
        {
          label: "Package exports",
          href: "/docs/reference/package-exports/",
        },
        {
          label: "Troubleshooting",
          href: "/docs/troubleshooting/",
        },
      ],
    },
  ],
});
