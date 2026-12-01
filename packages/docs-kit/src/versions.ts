import { pagePath, withBasePath } from "./config.js";

export interface DocsVersion {
  id: string | null;
  label: string;
  basePath: string;
  pages: string[];
  status: "next" | "latest" | "archived";
}

export interface VersionState {
  activeId: string | null;
  entries: DocsVersion[];
  homeBasePath: string;
  latestId: string | null;
}

/** Create fresh state for sites without configured documentation versions. */
export function createVersionState(homeBasePath = "/"): VersionState {
  return { activeId: null, latestId: null, homeBasePath, entries: [] };
}

/** Cross-version navigation uses full document loads between independent builds. */
export function versionHref(target: DocsVersion, path: string): string {
  const url = new URL(path, "https://docs.invalid");
  const pathname = pagePath(decodeURI(url.pathname));
  const destination = target.pages.includes(pathname)
    ? `${pagePath(url.pathname)}${url.search}${url.hash}`
    : "/docs/";

  return withBasePath(destination, target.basePath);
}
