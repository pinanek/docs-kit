declare module "*.md" {
  const Content: import("mdx/types").MDXContent;
  export const metadata: { title: string; description: string };
  export const toc: import("./features/documentation/types.js").TocItem[];
  export default Content;
}
declare module "*.mdx" {
  const Content: import("mdx/types").MDXContent;
  export const metadata: { title: string; description: string };
  export const toc: import("./features/documentation/types.js").TocItem[];
  export default Content;
}
