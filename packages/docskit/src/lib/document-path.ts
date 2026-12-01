export function documentSlug(file: string): string {
  return file
    .replace(/^\/content\//, "")
    .replace(/(^|\/)index\.(?:md|mdx)$/, "")
    .replace(/\.(?:md|mdx)$/, "");
}

export function documentPath(slug: string): string {
  return /^(?:api-references)(?:\/|$)/.test(slug)
    ? `/${slug}/`
    : `/docs${slug ? `/${slug}/` : "/"}`;
}

export function markdownPath(path: string): string {
  return /^\/(docs|api-references)\/$/.test(path)
    ? `${path}index.md`
    : `${path.replace(/\/$/, "")}.md`;
}
