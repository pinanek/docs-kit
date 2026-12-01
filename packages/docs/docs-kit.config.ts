import { defineDocs } from "@pinanek/docs-kit";
import apiNavigation from "./.generated/api-navigation";

export default defineDocs({
  name: "Docs Kit",
  repository: "https://github.com/pinanek/docs-kit",
  copyright: "© 2026 Docs Kit contributors",
  footerLinks: [
    { label: "Logos", href: "https://github.com/pinanek/docs-kit/tree/main/logos", icon: "Images" },
    {
      label: "MIT License",
      href: "https://github.com/pinanek/docs-kit/blob/main/LICENSE",
      icon: "Scale",
    },
    { label: "GitHub", href: "https://github.com/pinanek/docs-kit", icon: "github" },
  ],
  logo: {
    light: "/logos/docs-kit-logo-light.svg",
    dark: "/logos/docs-kit-logo-dark.svg",
  },
  favicon: {
    light: "/logos/docs-kit-icon-light.svg",
    dark: "/logos/docs-kit-icon-dark.svg",
  },
  description:
    "Build opinionated static documentation sites with Markdown, search, and versioning.",
  url: process.env.DOCS_SITE_URL ?? "https://docs-kit.pinanek.me/",
  basePath: process.env.DOCS_BASE_PATH ?? "/",
  homepage: "./components/homepage.tsx",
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
          label: "Homepage",
          href: "/docs/customization/homepage/",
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
