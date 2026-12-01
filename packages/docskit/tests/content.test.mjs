import { test } from "node:test";
import assert from "node:assert/strict";
import { createDocuments } from "../dist/content.js";
import {
  defineDocs,
  normalizeBasePath,
  pagePath,
  withBasePath,
  flattenNavigation,
} from "../dist/config.js";

const load = async () => ({ default: () => null, toc: [], metadata: { title: "Test" } });
const docs = createDocuments(
  Object.fromEntries(
    [
      "/content/index.md",
      "/content/install.mdx",
      "/content/guides/index.md",
      "/content/guides/nested/page.md",
      "/content/api-references/index.md",
      "/content/api-references/python/index.md",
    ].map((file) => [file, load]),
  ),
);

test("index routes, nested routes and API routes are separated", () => {
  assert.deepEqual(docs.getStaticPaths(), [["guides"], ["guides", "nested", "page"], ["install"]]);
  assert.deepEqual(docs.getStaticPaths("api-references"), [["python"]]);
  assert.equal(docs.getDocument("").file, "/content/index.md");
  assert.equal(docs.getDocument("guides").file, "/content/guides/index.md");
  assert.throws(() => docs.getDocument("missing"), /Unknown documentation/);
});

test("ambiguous content routes fail before static generation", () => {
  assert.throws(
    () => createDocuments({ "/content/guide.md": load, "/content/guide/index.mdx": load }),
    /duplicate routes/,
  );
});

test("missing frontmatter reports the source file during loading", async () => {
  await assert.rejects(
    docs.getDocument("").load(),
    /\/content\/index.md: frontmatter requires title and description/,
  );
});

test("relative Markdown links cross sections and preserve queries and fragments", () => {
  const resolve = (href) => docs.resolveDocumentLink(href, "/content/guides/index.md");
  assert.equal(resolve("../install.mdx?view=full#setup"), "/docs/install/?view=full#setup");
  assert.equal(
    resolve("../api-references/python/index.md#engine"),
    "/api-references/python/#engine",
  );
  for (const href of [
    "#setup",
    "https://example.com/a.md",
    "mailto:hello@example.com",
    "/images/a.svg",
    "//cdn.example/a.md",
    undefined,
  ]) {
    assert.equal(resolve(href), href);
  }
});

test("base paths and page URLs preserve URL semantics", () => {
  assert.equal(normalizeBasePath("/project"), "/project/");
  for (const path of ["project", "//host", "/project?x", "/project#x"])
    assert.throws(() => normalizeBasePath(path));
  assert.equal(withBasePath("/docs/", "/project/"), "/project/docs/");
  assert.equal(withBasePath("https://example.com/", "/project/"), "https://example.com/");
  assert.equal(pagePath("/docs?x=1#title"), "/docs/?x=1#title");
  assert.equal(pagePath("/schema.json?x=1"), "/schema.json?x=1");
  assert.equal(pagePath("//example.com"), "//example.com");
});

test("site defaults and recursive navigation contain no project-specific data", () => {
  const config = defineDocs({
    name: "Example",
    description: "Docs",
    url: "https://example.com",
    navigation: [],
  });
  assert.equal(config.basePath, "/");
  assert.deepEqual(config.links, [{ label: "Documentation", href: "/docs/" }]);
  assert.deepEqual(
    flattenNavigation([
      { label: "Group", items: [{ label: "Nested", items: [{ label: "Page", href: "/docs/" }] }] },
    ]),
    [{ label: "Page", href: "/docs/" }],
  );
});
