declare module "virtual:docskit/config" {
  const config: import("../config.js").DocsConfig;
  export default config;
}
declare module "virtual:docskit/content" {
  const content: Record<string, () => Promise<import("../content.js").DocumentModule>>;
  export default content;
}
declare module "virtual:docskit/homepage" {
  const Homepage: import("react").ComponentType;
  export default Homepage;
}
declare module "virtual:docskit/components" {
  const components: import("mdx/types").MDXComponents;
  export default components;
}
declare module "virtual:docskit/styles" {}
declare module "virtual:docskit/og-logo" {
  const logo: string | null;
  export default logo;
}
declare module "virtual:docskit/versions" {
  const versions: import("../versions.js").VersionState;
  export default versions;
}

declare module "virtual:docskit/footer-icons" {
  const icons: Partial<Record<string, import("lucide-react").LucideIcon>>;
  export default icons;
}
