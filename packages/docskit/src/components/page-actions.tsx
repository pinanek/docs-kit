import { Show } from "solid-js";
import FileText from "@lucide/solid/icons/file-text";
import Pencil from "@lucide/solid/icons/pencil";
import { CopyPageButton } from "./copy-page-button.js";
import { site, url } from "../site.js";
import { markdownPath } from "../lib/document-path.js";

export function PageActions(props: {
  path: string;
  file: string;
}): import("@solidjs/web").JSX.Element | null {
  const editLink = () => !props.file.startsWith("/content/api-references/") && site.editLink;
  const sourcePath = () =>
    props.file
      .replace(/^\/content\//, "")
      .split("/")
      .map(encodeURIComponent)
      .join("/");
  const markdown = () => url(markdownPath(props.path));

  return (
    <Show when={site.markdown || editLink()}>
      <nav class="docskit-page-actions" aria-label="Page actions" data-pagefind-ignore>
        {site.markdown && (
          <>
            <CopyPageButton href={markdown()} />
            <a href={markdown()} download>
              <FileText size={14} aria-hidden="true" />
              Markdown
            </a>
          </>
        )}
        <Show when={editLink()}>
          {(link) => (
            <a
              href={link().pattern.replaceAll(":path", sourcePath())}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Pencil size={14} aria-hidden="true" />
              {link().text}
            </a>
          )}
        </Show>
      </nav>
    </Show>
  );
}
