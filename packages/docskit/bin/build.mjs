import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { runTool } from "./process.mjs";

export async function buildSite(runtime) {
  // Clear this runtime's build while retaining the project's last public output.
  await rm(resolve(runtime, "dist"), { recursive: true, force: true });
  await runTool("waku", "waku", ["build"], runtime, "build");
  await runTool(
    "pagefind",
    "pagefind",
    ["--site", "dist/public", "--glob", "{docs,api-references}/**/*.html"],
    runtime,
    "build",
  );
}
