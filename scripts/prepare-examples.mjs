import { cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const examplesRoot = fileURLToPath(new URL("../examples/", import.meta.url));
const basicRoot = join(examplesRoot, "basic");
const examples = ["basic", "branded", "custom-homepage"];
const requested = process.argv.slice(2);
const selected = requested.length ? requested : examples;

for (const name of selected) {
  if (!examples.includes(name)) throw new Error(`Unknown example: ${name}`);
}

for (const name of selected) {
  if (name === "basic") continue;

  const target = join(examplesRoot, name);
  await mkdir(target, { recursive: true });

  // The other examples reuse basic content while keeping their customizations.
  await rm(join(target, "content"), { recursive: true, force: true });
  await cp(join(basicRoot, "content"), join(target, "content"), { recursive: true });
}

console.log(`Prepared examples: ${selected.join(", ")}`);
