declare module "virtual:docskit/config" {
  const config: import("../config.js").DocsConfig;
  export default config;
}
declare module "virtual:docskit/content" {
  const content: Record<string, () => Promise<import("../content.js").DocumentModule>>;
  export default content;
}
declare module "virtual:docskit/routes" {
  export const documentRoutes: Record<string, import("solid-js").Component | undefined>;
}
declare module "virtual:docskit/homepage" {
  const Homepage: import("solid-js").Component;
  export default Homepage;
}
declare module "virtual:docskit/components" {
  const components: import("../mdx/types.js").MDXComponents;
  export default components;
}
declare module "virtual:docskit/styles" {}
declare module "virtual:docskit/footer-icons" {
  const icons: Partial<Record<string, import("@lucide/solid").LucideIcon>>;
  export default icons;
}
