import type { ResolvedDocsConfig } from "../config.js";
import type { DocsVersion } from "../versions.js";

export function indexVersion(
  entry: DocsVersion,
  config: ResolvedDocsConfig,
  latestId: string | null,
): boolean {
  if (entry.status === "latest") return true;
  const options = config.sitemap;
  if (entry.id === null) return latestId === null || (options !== false && options.includeNext);
  return options !== false && options.includeArchives;
}
