import FileText from "lucide-react/icons/file-text";
import Pencil from "lucide-react/icons/pencil";
import { CopyPageButton } from "./copy-page-button.js";
import { site, url } from "../site.js";
import { markdownPath } from "../lib/document-path.js";

export function PageActions({
  path,
  file,
}: {
  path: string;
  file: string;
}): import("react").JSX.Element | null {
  const editLink = !file.startsWith("/content/api-references/") && site.editLink;
  if (!site.markdown && !editLink) return null;
  const sourcePath = file
    .replace(/^\/content\//, "")
    .split("/")
    .map(encodeURIComponent)
    .join("/");
  const markdown = url(markdownPath(path));

  return (
    <nav className="docskit-page-actions" aria-label="Page actions" data-pagefind-ignore>
      {site.markdown && (
        <>
          <CopyPageButton key={markdown} href={markdown} />
          <a href={markdown} download>
            <FileText size={14} aria-hidden="true" />
            Markdown
          </a>
        </>
      )}
      {editLink && (
        <a
          href={editLink.pattern.replaceAll(":path", sourcePath)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Pencil size={14} aria-hidden="true" />
          {editLink.text}
        </a>
      )}
    </nav>
  );
}
