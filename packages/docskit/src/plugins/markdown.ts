import rehypeComfit from "@comfit/rehype";
import mdx from "@mdx-js/rollup";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import { defListHastHandlers, remarkDefinitionList } from "remark-definition-list";
import remarkMath from "remark-math";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import rehypeToc from "./rehype-toc.js";
import rehypeAlert from "./rehype-alert.js";
import rehypeCodeBlock from "./rehype-code-block.js";
import rehypeCodeTabs from "./rehype-code-tabs.js";
import rehypeFigure from "./rehype-figure.js";
import rehypeMathStyles from "./rehype-math-styles.js";

export function markdownPlugin(): ReturnType<typeof mdx> {
  return mdx({
    include: /\.(md|mdx)$/,
    format: "mdx",
    mdxExtensions: [".md", ".mdx"],
    remarkPlugins: [
      remarkGfm,
      remarkFrontmatter,
      [remarkMdxFrontmatter, { name: "metadata" }],
      remarkMath,
      remarkDefinitionList,
    ],
    remarkRehypeOptions: { handlers: defListHastHandlers },
    rehypePlugins: [
      rehypeAlert,
      rehypeFigure,
      rehypeKatex,
      rehypeMathStyles,
      rehypeSlug,
      rehypeToc,
      [rehypeComfit, { classPrefix: "syntax-" }],
      rehypeCodeBlock,
      rehypeCodeTabs,
    ],
  });
}
