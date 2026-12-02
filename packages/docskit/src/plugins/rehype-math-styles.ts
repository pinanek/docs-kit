import type { Root } from "hast";
import type { MdxJsxFlowElementHast } from "mdast-util-mdx-jsx";
import type { MdxjsEsmHast } from "mdast-util-mdxjs-esm";
import { EXIT, visit } from "unist-util-visit";

const name = "_DocskitMathStyles";
const source = "virtual:docskit/math-styles";

export default function rehypeMathStyles(): (tree: Root) => void {
  return (tree) => {
    let hasMath = false;

    visit(tree, "element", (node) => {
      if (Array.isArray(node.properties.className) && node.properties.className.includes("katex")) {
        hasMath = true;
        return EXIT;
      }
    });

    if (!hasMath) return;

    const stylesImport: MdxjsEsmHast = {
      type: "mdxjsEsm",
      value: "",
      data: {
        estree: {
          type: "Program",
          sourceType: "module",
          body: [
            {
              type: "ImportDeclaration",
              specifiers: [
                {
                  type: "ImportSpecifier",
                  imported: { type: "Identifier", name: "MathStyles" },
                  local: { type: "Identifier", name },
                },
              ],
              source: { type: "Literal", value: source },
              attributes: [],
            },
          ],
        },
      },
    };
    const styles: MdxJsxFlowElementHast = {
      type: "mdxJsxFlowElement",
      name,
      attributes: [],
      children: [],
    };
    tree.children.unshift(stylesImport, styles);
  };
}
