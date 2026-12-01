import type { MDXComponents } from "@pinanek/docs-kit";

export default {
  h2: ({ children, ...props }) => (
    <h2 {...props} className="handbook-heading">
      {children}
    </h2>
  ),
} satisfies MDXComponents;
