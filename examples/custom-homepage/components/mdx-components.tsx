import type { MDXComponents } from "@pinanek/docskit/mdx";

export default {
  h2: (props) => (
    <h2 {...props} class="handbook-heading">
      {props.children}
    </h2>
  ),
} satisfies MDXComponents;
