import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { DocsConfig } from "../config.js";
import type { readDocumentSources } from "./document-sources.js";

export async function writeRuntimeRoutes(
  projectRoot: string,
  runtime: string,
  pages: DocsConfig["pages"],
  sources: Awaited<ReturnType<typeof readDocumentSources>>["sources"],
): Promise<void> {
  const runtimeSource = resolve(runtime, "src");
  const documentDirectory = resolve(runtimeSource, "document-routes");
  await mkdir(documentDirectory, { recursive: true });

  const customRoutes = Object.entries(pages ?? {}).map(
    ([path, module]) =>
      `{ path: ${JSON.stringify(path)}, component: lazy(() => import(${JSON.stringify(resolve(projectRoot, module))})) }`,
  );
  const documentRoutes = await Promise.all(
    sources.map(async ({ file, path }) => {
      const specifier = JSON.stringify(`/content/${file}`);
      const name = createHash("sha256").update(file).digest("hex");

      // Solid maps a literal lazy import to the client chunk for this route component.
      await writeFile(
        resolve(documentDirectory, `${name}.tsx`),
        `import { Document } from "@pinanek/docskit/documents";
import * as content from ${specifier};

export default function Page() {
  return <Document file={${specifier}} module={content} />;
}
`,
        { flag: "wx" },
      ).catch((error: NodeJS.ErrnoException) => {
        if (error.code !== "EEXIST") throw error;
      });

      return {
        loader: `${specifier}: lazy(() => import("./document-routes/${name}.tsx"))`,
        route: `{ path: ${JSON.stringify(path)}, component: documentRoutes[${specifier}] }`,
      };
    }),
  );

  await writeFile(
    resolve(runtimeSource, "routes.tsx"),
    `import { lazy } from "solid-js";

export const documentRoutes = {${documentRoutes.map(({ loader }) => loader).join(",\n")}};
export const routes = [${[...documentRoutes.map(({ route }) => route), ...customRoutes].join(",\n")}];\n`,
  );
}
