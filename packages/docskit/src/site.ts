import config from "virtual:docskit/config";
export { default as versions } from "virtual:docskit/versions";
import { defineDocs, pagePath, withBasePath, type ResolvedDocsConfig } from "./config.js";
export const site: ResolvedDocsConfig = defineDocs(config);
export { pagePath };
export const url = (path: string): string => withBasePath(path, site.basePath);
