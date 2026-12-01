import { Alert } from "../mdx/alert.js";
import { versions } from "../site.js";
import { versionHref } from "../versions.js";

export function VersionBanner({ path }: { path: string }): import("react").JSX.Element | null {
  const active = versions.entries.find(({ id }) => id === versions.activeId);
  const latest = versions.entries.find(({ id }) => id === versions.latestId && id !== null);
  if (!active || active.status === "latest") return null;

  if (active.status === "next") {
    return (
      <div className="docs-kit-version-note" data-pagefind-ignore>
        <Alert kind="note">
          <p>You’re reading unreleased documentation. Features may change before release.</p>
          {latest && (
            <p>
              <a href={versionHref(latest, path)}>Read the latest stable documentation</a>
            </p>
          )}
        </Alert>
      </div>
    );
  }

  return (
    <aside
      className="docs-kit-version-banner"
      aria-label="Documentation version"
      data-pagefind-ignore
    >
      <p>
        You’re reading archived documentation for <strong>{active.label}</strong>.
      </p>
      {latest && <a href={versionHref(latest, path)}>Read the latest stable documentation</a>}
    </aside>
  );
}
