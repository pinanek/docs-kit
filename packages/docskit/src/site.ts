import config from "virtual:docskit/config";
import { defineDocs, pagePath, withBasePath, type ResolvedDocsConfig } from "./config.js";
export const site: ResolvedDocsConfig = defineDocs(config);
export { pagePath };
export const url = (path: string): string => withBasePath(path, site.basePath);
