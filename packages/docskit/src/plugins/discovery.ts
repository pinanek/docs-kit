import type { Plugin } from "vite";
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
        if (!/\.(?:md|txt|xml)$/.test(path)) return next();

        try {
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
