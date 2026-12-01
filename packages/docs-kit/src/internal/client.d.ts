declare module "virtual:docs-kit/config" {
  const config: import("../config.js").DocsConfig;
  export default config;
}
declare module "virtual:docs-kit/content" {
  const content: Record<string, () => Promise<import("../content.js").DocumentModule>>;
  export default content;
}
declare module "virtual:docs-kit/homepage" {
  const Homepage: import("react").ComponentType;
  export default Homepage;
}
declare module "virtual:docs-kit/components" {
  const components: import("mdx/types").MDXComponents;
  export default components;
}
declare module "virtual:docs-kit/styles" {}
declare module "virtual:docs-kit/og-logo" {
  const logo: string | null;
  export default logo;
}
declare module "virtual:docs-kit/versions" {
  const versions: import("../versions.js").VersionState;
  export default versions;
}
