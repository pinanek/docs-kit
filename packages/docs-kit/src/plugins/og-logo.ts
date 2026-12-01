import { readFile } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import type { Plugin } from "vite";
import type { DocsConfig } from "../config.js";

const publicId = "virtual:docs-kit/og-logo";
const resolvedId = "\0docs-kit:og-logo";
const mimeTypes: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

export function ogLogoPlugin(
  projectRoot: string,
  options: Pick<DocsConfig, "logo" | "og">,
): Plugin {
  return {
    name: "docs-kit-og-logo",
    resolveId(id) {
      if (id === publicId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;
      if (options.og === false || options.og?.logo === false) return "export default null;";

      const logo =
        options.og?.logo ?? (typeof options.logo === "string" ? options.logo : options.logo?.light);

      if (!logo || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(logo)) return "export default null;";

      const publicRoot = resolve(projectRoot, "public");
      const pathname = decodeURIComponent(new URL(logo, "https://docs.invalid/").pathname);
      const file = resolve(publicRoot, pathname.replace(/^\/+/, ""));
      const publicPath = relative(publicRoot, file);

      if (publicPath === ".." || publicPath.startsWith(`..${sep}`) || isAbsolute(publicPath)) {
        throw new Error("The OG logo must be an asset inside public/.");
      }

      const mime = mimeTypes[extname(file).toLowerCase()];

      if (!mime) throw new Error("The OG logo must be an SVG, PNG, JPEG, or WebP image.");

      this.addWatchFile(file);
      const data = await readFile(file);

      return `export default ${JSON.stringify(`data:${mime};base64,${data.toString("base64")}`)};`;
    },
  };
}
