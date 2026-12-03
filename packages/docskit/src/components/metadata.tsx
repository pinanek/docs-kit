import { useHead, type HeadTag } from "@solidjs/web";
import { pagePath, site, url } from "../site.js";

export type MetadataValues = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function Metadata(props: MetadataValues): null {
  useHead(() => {
    const title = props.title ?? site.title;
    const description = props.description ?? site.description;
    const pageTitle = title === site.title ? title : `${title} | ${site.name}`;
    const pageUrl = new URL(url(pagePath(props.path ?? "/")), site.url).href;
    const image = props.image ?? site.image;
    const imageUrl = image ? new URL(url(image), site.url).href : undefined;
    const imageAlt = props.imageAlt ?? site.imageAlt;
    const named = (name: string, content: string): HeadTag => ({
      tag: "meta",
      props: { name, content },
    });
    const og = (name: string, content: string): HeadTag => ({
      tag: "meta",
      props: { property: `og:${name}`, content },
    });

    return [
      { tag: "title", props: { children: pageTitle } },
      { tag: "link", props: { rel: "canonical", href: pageUrl } },
      named("generator", "@pinanek/docskit"),
      named("description", description),
      ...(props.noIndex ? [named("robots", "noindex, follow")] : []),
      og("type", props.type ?? "website"),
      og("title", pageTitle),
      og("site_name", site.name),
      og("description", description),
      og("url", pageUrl),
      named("twitter:card", imageUrl ? "summary_large_image" : "summary"),
      named("twitter:title", pageTitle),
      named("twitter:description", description),
      ...(imageUrl
        ? [
            og("image", imageUrl),
            og("image:width", "1200"),
            og("image:height", "630"),
            og("image:alt", imageAlt ?? ""),
            named("twitter:image", imageUrl),
            named("twitter:image:alt", imageAlt ?? ""),
          ]
        : []),
    ];
  });
  return null;
}
