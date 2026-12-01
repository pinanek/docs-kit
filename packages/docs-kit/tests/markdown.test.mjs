import { test } from "node:test";
import assert from "node:assert/strict";
import { docsPlugins } from "../dist/waku.js";

const compile = async (markdown, extension = "md") => {
  const plugin = docsPlugins().find((plugin) => plugin.name === "@mdx-js/rollup");
  const result = await plugin.transform(markdown, `/content/test.${extension}`);
  return result.code;
};

test("the shared pipeline exports frontmatter and TOC, and renders alerts, captions and math", async () => {
  const code = await compile(`---
title: Example
description: Test page
---
# Example

## First heading

> [!NOTE]
> Keep this in mind.

![Diagram](/diagram.svg "A caption")

$a^2$
`);
  for (const expected of [
    "export const metadata",
    "export const toc",
    "first-heading",
    "Alert",
    "figcaption",
    "A caption",
    "katex",
  ]) {
    assert.ok(code.includes(expected), `Compiled output should include ${expected}`);
  }
});

test("code tabs derive labels and fence metadata at build time for .mdx", async () => {
  const code = await compile(
    '<CodeTabs>\n<CodeTab label="npm">\n\n```sh title="Install"\nnpm install example\n```\n\n</CodeTab>\n</CodeTabs>',
    "mdx",
  );
  for (const expected of ["tabs:", "npm", "Install", "data-code", "data-language", "syntax-"]) {
    assert.ok(code.includes(expected), `Compiled output should include ${expected}`);
  }
});

test("invalid code tabs fail the build with an actionable message", async () => {
  await assert.rejects(
    compile("<CodeTabs>\n<CodeTab>\nMissing label\n</CodeTab>\n</CodeTabs>"),
    /nonempty string label/,
  );
  await assert.rejects(
    compile('<CodeTabs>\n<CodeTab label="A" />\n<CodeTab label="A" />\n</CodeTabs>'),
    /Duplicate CodeTab label/,
  );
});
