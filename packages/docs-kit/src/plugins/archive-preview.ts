import { readFile, stat } from "node:fs/promises";
import { extname, isAbsolute, relative, resolve, sep } from "node:path";
import type { Plugin } from "vite";

export interface ArchiveDirectory {
  basePath: string;
  directory: string;
}

const mimeTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".wasm": "application/wasm",
};

/** Serve frozen archive builds before the current development router. */
export function archivePreviewPlugin(archives: ArchiveDirectory[]): Plugin {
  return {
    name: "docs-kit-archive-preview",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (!request.url || !["GET", "HEAD"].includes(request.method ?? "")) return next();

        const pathname = new URL(request.url, "http://docs.invalid").pathname;
        const archive = archives.find(
          ({ basePath }) => pathname === basePath.slice(0, -1) || pathname.startsWith(basePath),
        );
        if (!archive) return next();

        try {
          const suffix = decodeURIComponent(pathname.slice(archive.basePath.length));
          let file = resolve(archive.directory, suffix || "index.html");
          const local = relative(archive.directory, file);
          if (local === ".." || local.startsWith(`..${sep}`) || isAbsolute(local)) {
            response.statusCode = 403;
            response.end("Forbidden");
            return;
          }
          if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
          const data = await readFile(file);
          response.setHeader(
            "Content-Type",
            mimeTypes[extname(file)] ?? "application/octet-stream",
          );
          response.setHeader("Content-Length", data.length);
          response.setHeader("Cache-Control", "no-store");
          response.end(request.method === "HEAD" ? undefined : data);
        } catch (error) {
          const code = (error as NodeJS.ErrnoException).code;
          if (code === "ENOENT" || code === "ENOTDIR") {
            response.statusCode = 404;
            response.end("Archived documentation page not found.");
          } else if (error instanceof URIError) {
            response.statusCode = 400;
            response.end("Invalid URL");
          } else next(error);
        }
      });
    },
  };
}
