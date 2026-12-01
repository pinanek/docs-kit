import { Metadata } from "../../components/metadata.js";
import { components } from "../../mdx/components.js";
import customComponents from "virtual:docs-kit/components";
import proseStyles from "../../mdx/prose.module.css";
import { getDocument, isApiReference, resolveDocumentLink } from "./documents.js";
import { DocsFooter } from "./footer.js";
import styles from "./layout.module.css";
import { DocsSidebar } from "./sidebar.js";
import { DocsToc } from "./toc.js";
import { VersionBanner } from "../../components/version-banner.js";

export async function Document({
  slug = [],
}: {
  slug?: string[];
}): Promise<import("react").JSX.Element> {
  const document = getDocument(slug.join("/"));
  const { default: Content, toc, metadata } = await document.load();
  const mdxComponents = { ...components, ...customComponents };
  const Anchor = mdxComponents.a ?? components.a;
  const apiReferences = isApiReference(document.slug);
  const headings = toc.filter((item) => apiReferences || item.depth <= 3);
  const path = apiReferences
    ? `/${document.slug}/`
    : `/docs${document.slug ? `/${document.slug}/` : ""}`;

  return (
    <>
      <Metadata {...document.metadata} {...metadata} path={path} />
      <DocsSidebar apiReferences={apiReferences} toc={headings} />
      <div className={styles.document} data-has-toc={headings.length > 0 || undefined}>
        <DocsToc key={document.slug} items={headings} />
        <div className={styles.content}>
          <VersionBanner path={path} />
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
