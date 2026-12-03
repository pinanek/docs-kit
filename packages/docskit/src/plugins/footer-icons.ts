import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { FooterLink } from "../config.js";

export function footerIconModule(links: FooterLink[]): string {
  const names = new Set(links.flatMap(({ icon }) => (icon && icon !== "github" ? [icon] : [])));
  const icons = new URL("./", import.meta.resolve("@lucide/solid/icons/x"));
  const entries = [...names].flatMap((name) => {
    if (!/^[A-Z][a-zA-Z0-9]*$/.test(name)) return [];
    const slug = name.replace(
      /[A-Z]/g,
      (letter, index) => (index ? "-" : "") + letter.toLowerCase(),
    );
    return existsSync(fileURLToPath(new URL(`${slug}.mjs`, icons))) ? [{ name, slug }] : [];
  });
  const imports = entries.map(
    ({ slug }, index) => `import Icon${index} from "@lucide/solid/icons/${slug}";`,
  );
  const mapping = entries.map(({ name }, index) => `${JSON.stringify(name)}: Icon${index}`);
  return `${imports.join("\n")}\nexport default Object.assign(Object.create(null), {${mapping.join(",")}});`;
}
