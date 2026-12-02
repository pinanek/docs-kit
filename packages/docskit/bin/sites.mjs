import { resolve } from "node:path";
import { withBasePath } from "../dist/config.js";
import { prepareRuntime } from "./runtime.mjs";
import { loadProject } from "./versions.mjs";

export async function prepareSites(projectRoot, mode, { archives = true } = {}) {
  const project = await loadProject(projectRoot, mode);
  const additionalSites = (archives ? project.sites : []).map((site) => ({
    ...site,
    runtime: resolve(
      projectRoot,
      ".docskit",
      "archive-runtimes",
      site.entry.id === null ? "next" : `release-${site.entry.id}`,
    ),
  }));
  const discovery = {
    config: project.config,
    state: project.state,
    sites: [project.primary, ...additionalSites].map(({ entry, contentRoot }) => ({
      entry,
      contentRoot,
    })),
  };
  const runtime = await prepareRuntime(projectRoot, {
    discovery,
    pages: project.config.pages,
    contentRoot: project.primary.contentRoot,
    configOverrides: project.primary.navigation,
    versionState: project.state,
    previewArchives:
      mode === "development"
        ? additionalSites.map(({ entry, runtime }) => ({ basePath: entry.basePath, runtime }))
        : [],
  });
  const image = project.config.image
    ? new URL(withBasePath(project.config.image, project.config.basePath), project.config.url).href
    : undefined;
  for (const site of additionalSites) {
    await prepareRuntime(projectRoot, {
      pages: project.config.pages,
      runtimeRoot: site.runtime,
      contentRoot: site.contentRoot,
      configOverrides: {
        ...site.navigation,
        basePath: site.entry.basePath,
        og: false,
        ...(image ? { image } : {}),
      },
      versionState: { ...project.state, activeId: site.entry.id },
      siteUrl: project.config.url,
      sharedPages: true,
    });
  }
  return { ...project, runtime, additionalSites, discovery };
}
