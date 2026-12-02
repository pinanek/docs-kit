import { readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { FooterLink } from "../config.js";

const require = createRequire(import.meta.url);

export function footerIconModule(links: FooterLink[]): string {
  const names = new Set(links.flatMap(({ icon }) => (icon && icon !== "github" ? [icon] : [])));
  if (!names.size) return "export default Object.create(null);";

  // Use Lucide's Node entry to validate names outside Vite's React module graph.
  // Only the selected per-icon entry points participate in the RSC build.
  const { icons } = require("lucide-react") as typeof import("lucide-react");
  const directory = dirname(fileURLToPath(import.meta.resolve("lucide-react/icons/x")));
  const entries = new Map<string, string>();

  for (const file of readdirSync(directory).sort()) {
    if (!file.endsWith(".mjs")) continue;
    const slug = file.slice(0, -4);
    const name = slug.replace(/(^|-)(\w)/g, (_, _separator, letter: string) =>
      letter.toUpperCase(),
    );
    if (names.has(name) && Object.hasOwn(icons, name)) entries.set(name, slug);
  }

  const imports = [...entries.values()].map(
    (slug, index) => `import Icon${index} from ${JSON.stringify(`lucide-react/icons/${slug}`)};`,
  );
  const mapping = [...entries.keys()].map((name, index) => `${JSON.stringify(name)}: Icon${index}`);
  return `${imports.join("\n")}\nexport default Object.assign(Object.create(null), {${mapping.join(",")}});`;
}
