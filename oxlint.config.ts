import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["typescript", "unicorn", "oxc", "jsx-a11y"],
  jsPlugins: ["eslint-plugin-solid"],
  settings: { solid: { version: 2 } },
  categories: { correctness: "error" },
  env: { browser: true, node: true },
  rules: {
    "no-debugger": "error",
    "solid/no-destructure": "error",
    "solid/reactivity": "error",
    "solid/removed-api": "error",
    "solid/no-single-arg-create-effect": "error",
    "solid/no-accessor-as-prop": "error",
    "solid/no-boolean-enumerated-attribute": "error",
    "solid/no-store-mutation-outside-setter": "error",
    "solid/no-write-in-pure-computation": "error",
    // Scrollable code and table regions need keyboard focus.
    "jsx-a11y/no-noninteractive-tabindex": ["error", { tags: ["pre", "section"] }],
  },
  ignorePatterns: ["**/node_modules/**", "**/dist/**", "**/.docskit/**", "**/pages.gen.ts"],
});
