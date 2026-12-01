import { withBasePath } from "../config.js";
import { pagePath, site, url, versions } from "../site.js";

export type MetadataValues = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

export function Metadata({
  title = site.title,
  description = site.description,
  path = "/",
  image = site.image,
  imageAlt = site.imageAlt,
  type = "website",
}: MetadataValues): import("react").JSX.Element {
  const pageTitle = title === site.title ? title : `${title} | ${site.name}`;
  const active = versions.entries.find(({ id }) => id === versions.activeId);
  const canonicalPath =
    /^\/(docs|api-references)(\/|$)/.test(path) && active
      ? withBasePath(pagePath(path), active.basePath)
      : url(pagePath(path));
  const pageUrl = new URL(canonicalPath, site.url).href;
  const imageUrl = image ? new URL(url(image), site.url).href : undefined;

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="generator" content="@pinanek/docs-kit" />
      <meta name="description" content={description} />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={pageUrl} />
      {imageUrl && (
        <>
          <meta property="og:image" content={imageUrl} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={imageAlt} />
        </>
      )}
      <meta name="twitter:card" content={imageUrl ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      {imageUrl && (
        <>
          <meta name="twitter:image" content={imageUrl} />
          <meta name="twitter:image:alt" content={imageAlt} />
        </>
      )}
    </>
  );
}
