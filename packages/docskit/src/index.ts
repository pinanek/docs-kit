export {
  defineDocs,
  normalizeBasePath,
  pagePath,
  withBasePath,
  flattenNavigation,
} from "./config.js";
export type {
  DocsConfig,
  ResolvedDocsConfig,
  NavLink,
  FooterLink,
  Group,
  Item,
  ThemeAsset,
  OgImageConfig,
  VersioningConfig,
  SitemapConfig,
  EditLinkConfig,
  MDXComponents,
} from "./config.js";
export type { MetadataValues } from "./components/metadata.js";
export type { DocumentModule, DocumentRecord, DocumentCollection } from "./content.js";
export type { TocItem } from "./features/documentation/types.js";
