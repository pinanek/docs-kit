import { runTool } from "./process.mjs";

export async function buildSite(runtime) {
  await runTool("vite", "vite", ["build"], runtime, "build");
  await runTool(
    "pagefind",
    "pagefind",
    ["--site", "dist/client", "--glob", "{docs,api-references}/**/*.html"],
    runtime,
    "build",
  );
}
