import config from "virtual:docs-kit/config";
export { default as versions } from "virtual:docs-kit/versions";
import { defineDocs, pagePath, withBasePath, type ResolvedDocsConfig } from "./config.js";
export const site: ResolvedDocsConfig = defineDocs(config);
export { pagePath };
export const url = (path: string): string => withBasePath(path, site.basePath);
