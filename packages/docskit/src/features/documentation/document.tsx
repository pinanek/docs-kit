import { Metadata } from "../../components/metadata.js";
import { components } from "../../mdx/components.js";
import customComponents from "virtual:docskit/components";
import proseStyles from "../../mdx/prose.module.css";
import { getDocument, isApiReference, resolveDocumentLink } from "./documents.js";
import { DocsFooter } from "./footer.js";
import styles from "./layout.module.css";
import { DocsSidebar } from "./sidebar.js";
import { DocsToc } from "./toc.js";
import { VersionBanner } from "../../components/version-banner.js";
import { PageActions } from "../../components/page-actions.js";
import { documentPath, markdownPath } from "../../lib/document-path.js";
import { site, url } from "../../site.js";

export interface DocumentProps {
  slug?: string[];
}

export async function Document({ slug = [] }: DocumentProps): Promise<import("react").JSX.Element> {
  const document = getDocument(slug.join("/"));
  const { default: Content, toc, metadata } = await document.load();
  const mdxComponents = { ...components, ...customComponents };
  const Anchor = mdxComponents.a ?? components.a;
  const apiReferences = isApiReference(document.slug);
  const headings = toc.filter((item) => apiReferences || item.depth <= 3);
  const path = documentPath(document.slug);

  return (
    <>
      <Metadata {...document.metadata} {...metadata} path={path} />
      {site.markdown && (
        <link rel="alternate" type="text/markdown" href={url(markdownPath(path))} />
      )}
      <DocsSidebar apiReferences={apiReferences} toc={headings} />
      <div className={styles.document} data-has-toc={headings.length > 0 || undefined}>
        <DocsToc key={document.slug} items={headings} />
        <div className={styles.content}>
          <VersionBanner path={path} />
          <PageActions path={path} file={document.file} />
          <article className={proseStyles.prose} id="docs-content" tabIndex={-1} data-pagefind-body>
            <Content
              components={{
                ...mdxComponents,
                a: ({ href, ...props }) => (
                  <Anchor {...props} href={resolveDocumentLink(href, document.file)} />
                ),
              }}
            />
          </article>
          <DocsFooter path={path} />
        </div>
      </div>
    </>
  );
}

export { getStaticPaths } from "./documents.js";
