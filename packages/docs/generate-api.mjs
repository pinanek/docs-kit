import { Application } from "typedoc";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import options, { modules } from "./typedoc.config.mjs";

const root = fileURLToPath(new URL("./", import.meta.url));
const output = join(root, "content", "api-references");
const generated = join(root, ".generated");
const { version } = JSON.parse(
  await readFile(new URL("../docs-kit/package.json", import.meta.url), "utf8"),
);

const args = process.argv.slice(2).filter((arg) => arg !== "--");
if (args.some((arg) => arg !== "--release")) throw new Error("Usage: pnpm api [--release]");
const apiVersion = args.includes("--release") ? version : "Next (unreleased)";

const app = await Application.bootstrapWithPlugins({ ...options, out: output });
const project = await app.convert();
if (!project || app.logger.hasErrors())
  throw new Error("TypeDoc could not convert the public API.");

for (const child of project.children ?? []) {
  const source = child.sources?.[0]?.fullFileName?.replaceAll("\\", "/");
  const spec = modules.find(
    ({ file }) => source?.endsWith(`/src/${file}`) || child.name === file.replace(/\.tsx?$/, ""),
  );
  if (!spec) throw new Error(`Unexpected TypeDoc entry point: ${child.name}`);
  child.name = spec.id;
}

await app.generateOutputs(project);
if (app.logger.hasErrors()) throw new Error("TypeDoc could not render the public API.");

const labels = new Map(modules.map(({ id, name }) => [`${id}.md`, name]));
const links = [];

async function finish(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await finish(file);
      continue;
    }
    if (!entry.name.endsWith(".md")) continue;

    const path = relative(output, file).replaceAll("\\", "/");
    if (path !== "index.md" && !labels.has(path))
      throw new Error(`Unexpected generated API page: ${path}`);
    const title = labels.get(path) ?? `API reference ${apiVersion}`;
    const body = await readFile(file, "utf8");
    const description = `${title} for @pinanek/docs-kit ${apiVersion}. Generated from the public TypeScript exports.`;
    await writeFile(
      file,
      `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\n---\n\n${body.replace(/^(# .+)$/m, `$1\n\nAPI version: \`${apiVersion}\`.`)}`,
    );
    const slug = path.replace(/(^|\/)index\.md$/, "").replace(/\.md$/, "");
    links.push({
      label: path === "index.md" ? "Overview" : title,
      href: `/api-references/${slug ? `${slug}/` : ""}`,
    });
  }
}
await finish(output);
if (links.length !== modules.length + 1)
  throw new Error("Generated API pages do not match the public entry points.");
links.sort((a, b) =>
  a.href === "/api-references/"
    ? -1
    : b.href === "/api-references/"
      ? 1
      : a.label.localeCompare(b.label),
);
await mkdir(generated, { recursive: true });
await writeFile(
  join(generated, "api-navigation.ts"),
  `import type { Group } from "@pinanek/docs-kit";\n\nconst navigation: Group[] = ${JSON.stringify([{ label: `API ${apiVersion}`, items: links }], null, 2)};\n\nexport default navigation;\n`,
);
console.log(`Generated ${links.length} API pages for @pinanek/docs-kit ${apiVersion}.`);
