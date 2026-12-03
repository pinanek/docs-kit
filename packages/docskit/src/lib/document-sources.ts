import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { createDocuments, type DocumentCollection } from "../content.js";
import { documentPath, documentSlug } from "./document-path.js";

interface DocumentSource {
  file: string;
  path: string;
}

async function sourceFiles(root: string, prefix = ""): Promise<string[]> {
  const files: string[] = [];

  for (const entry of await readdir(join(root, prefix), { withFileTypes: true })) {
    const path = prefix + entry.name;
    if (
      entry.isDirectory() ||
      (entry.isSymbolicLink() && (await stat(join(root, path))).isDirectory())
    ) {
      files.push(...(await sourceFiles(root, path + "/")));
    } else if (/\.(md|mdx)$/.test(path)) {
      files.push(path);
    }
  }

  return files.sort();
}

export async function readDocumentSources(
  contentRoot: string,
): Promise<{ sources: DocumentSource[]; documents: DocumentCollection }> {
  const names = await sourceFiles(contentRoot);
  const sources = names.map((file) => ({ file, path: documentPath(documentSlug(file)) }));
  const documents = createDocuments(
    Object.fromEntries(
      sources.map(({ file }) => [
        `/content/${file}`,
        async () => {
          throw new Error("Source-only collection");
        },
      ]),
    ),
  );

  return { sources, documents };
}
