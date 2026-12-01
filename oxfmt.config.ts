import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  trailingComma: "all",
  proseWrap: "preserve",
  sortPackageJson: false,
  associations: [
    {
      files: ["packages/docs/content/**/*.md", "examples/basic/content/**/*.md"],
      language: "mdx",
    },
  ],
  ignorePatterns: [
    "packages/docs/versions/**",
    "**/node_modules/**",
    "**/dist/**",
    "**/.waku/**",
    "**/.docs-kit/**",
    "**/pages.gen.ts",
    "**/package-lock.json",
    "**/pnpm-lock.yaml",
  ],
});
