import { dirname } from "node:path";
import type { Plugin } from "vite";
import { withBasePath } from "../config.js";
import { createDiscoveryFiles, type DiscoveryOptions } from "../lib/discovery.js";

/** Serve generated files in development without writing into the project's public directory. */
export function discoveryPlugin(options: DiscoveryOptions | undefined): Plugin {
  let files: ReturnType<typeof createDiscoveryFiles> | undefined;
  return {
    name: "docskit-discovery",
    handleHotUpdate() {
      files = undefined;
    },
    configureServer(server) {
      if (!options) return;
      server.middlewares.use(async (request, response, next) => {
        if (!request.url || !["GET", "HEAD"].includes(request.method ?? "")) return next();
        const path = new URL(request.url, "http://docs.invalid").pathname;
        try {
          if (
            options.config.og !== false &&
            path === withBasePath("/og.png", options.config.basePath)
          ) {
            const { renderOgImage } = await import("../og.js");
            const image = await renderOgImage(options.config, dirname(options.contentRoot));
            if (!image) return next();

            response.setHeader("Content-Type", "image/png");
            response.setHeader("Cache-Control", "no-store");
            response.setHeader("Content-Length", image.byteLength);
            response.end(request.method === "HEAD" ? undefined : image);
            return;
          }

          if (!/\.(?:md|txt|xml)$/.test(path)) return next();
          files ??= createDiscoveryFiles(options);
          const content = (await files).get(decodeURI(path));
          if (content === undefined) return next();
          response.setHeader(
            "Content-Type",
            path.endsWith(".xml")
              ? "application/xml; charset=utf-8"
              : path.endsWith(".md")
                ? "text/markdown; charset=utf-8"
                : "text/plain; charset=utf-8",
          );
          response.setHeader("Cache-Control", "no-store");
          response.setHeader("Content-Length", Buffer.byteLength(content));
          response.end(request.method === "HEAD" ? undefined : content);
        } catch (error) {
          files = undefined;
          next(error);
        }
      });
    },
  };
}
