import { createMemo, dynamicComponent } from "solid-js";
import { useHead, type JSX } from "@solidjs/web";
import { Metadata } from "../../components/metadata.js";
import { components } from "../../mdx/components.js";
import customComponents from "virtual:docskit/components";
import { documentRoutes } from "virtual:docskit/routes";
import proseStyles from "../../mdx/prose.module.css";
import { getDocument, isApiReference, resolveDocumentLink } from "./documents.js";
import { DocsFooter } from "./footer.js";
import styles from "./layout.module.css";
import { DocsSidebar } from "./sidebar.js";
import { DocsToc } from "./toc.js";
import { PageActions } from "../../components/page-actions.js";
import { documentPath, documentSlug, markdownPath } from "../../lib/document-path.js";
import { site, url } from "../../site.js";
import type { DocumentModule } from "../../content.js";

export interface DocumentProps {
  slug?: string[];
  file?: string;
  module?: DocumentModule;
}

const mdxComponents = { ...components, ...customComponents };
const Anchor = mdxComponents.a ?? components.a;

function DocumentContent(props: { file: string; module: DocumentModule }): JSX.Element {
  const slug = createMemo(() => documentSlug(props.file));
  const route = createMemo(() => documentPath(slug()));
  const apiReferences = createMemo(() => isApiReference(slug()));
  const headings = createMemo(() =>
    props.module.toc.filter((item) => apiReferences() || item.depth <= 3),
  );
  const Content = dynamicComponent(() => props.module.default);
  if (site.markdown)
    useHead(() => ({
      tag: "link",
      props: { rel: "alternate", type: "text/markdown", href: url(markdownPath(route())) },
    }));

  return (
    <>
      <Metadata {...props.module.metadata} path={route()} />
      <div class={styles.layout}>
        <DocsSidebar apiReferences={apiReferences()} toc={headings()} path={route()} />
        <div class={styles.document} data-has-toc={headings().length > 0 || undefined}>
          <DocsToc items={headings()} />
          <div class={styles.content}>
            <PageActions path={route()} file={props.file} />
            <article class={proseStyles.prose} id="docs-content" tabindex={-1} data-pagefind-body>
              <Content
                components={{
                  ...mdxComponents,
                  a: (link) => (
                    <Anchor
                      {...link}
                      href={
                        typeof link.href === "string"
                          ? resolveDocumentLink(link.href, props.file)
                          : link.href
                      }
                    />
                  ),
                }}
              />
            </article>
            <DocsFooter path={route()} />
          </div>
        </div>
      </div>
    </>
  );
}

export function Document(props: DocumentProps): JSX.Element {
  const View = dynamicComponent(() => {
    if (props.file && props.module) {
      const { file, module } = props;
      if (!module.metadata?.title?.trim() || !module.metadata.description?.trim()) {
        throw new Error(`${file}: frontmatter requires title and description`);
      }
      return () => <DocumentContent file={file} module={module} />;
    }
    const { file } = getDocument(props.slug?.join("/") ?? "");
    return documentRoutes[file];
  });
  return <View />;
}

export { getStaticPaths } from "./documents.js";
