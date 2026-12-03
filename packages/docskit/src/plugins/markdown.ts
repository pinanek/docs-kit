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
import type { MdxjsEsmHast } from "mdast-util-mdxjs-esm";

type Program = NonNullable<NonNullable<MdxjsEsmHast["data"]>["estree"]>;

function recmaSolidIntrinsics(): (tree: Program) => void {
  return (tree) => {
    const content = tree.body.find(
      (node) => node.type === "FunctionDeclaration" && node.id?.name === "_createMdxContent",
    );
    if (content?.type !== "FunctionDeclaration") return;

    for (const statement of content.body.body) {
      if (statement.type !== "VariableDeclaration") continue;

      for (const declaration of statement.declarations) {
        if (
          declaration.id.type !== "Identifier" ||
          declaration.id.name !== "_components" ||
          declaration.init?.type !== "ObjectExpression"
        ) {
          continue;
        }

        // MDX falls back to tag-name strings. Solid compiles member tags as component calls.
        for (const property of declaration.init.properties) {
          if (property.type !== "Property" || property.value.type !== "Literal") continue;
          if (typeof property.value.value !== "string") continue;

          const props = { type: "Identifier", name: "props" } as const;
          property.value = {
            type: "ArrowFunctionExpression",
            expression: true,
            params: [props],
            body: {
              type: "JSXElement",
              openingElement: {
                type: "JSXOpeningElement",
                name: { type: "JSXIdentifier", name: property.value.value },
                attributes: [{ type: "JSXSpreadAttribute", argument: props }],
                selfClosing: true,
              },
              closingElement: null,
              children: [],
            },
          };
        }
      }
    }
  };
}

export function markdownPlugin(): ReturnType<typeof mdx> {
  return mdx({
    include: /\.(md|mdx)$/,
    format: "mdx",
    mdxExtensions: [".md", ".mdx"],
    jsx: true,
    jsxImportSource: "@solidjs/web",
    elementAttributeNameCase: "html",
    stylePropertyNameCase: "css",
    recmaPlugins: [recmaSolidIntrinsics],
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
