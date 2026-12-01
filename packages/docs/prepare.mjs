import { cp } from "node:fs/promises";

await cp(new URL("../../logos/", import.meta.url), new URL("./public/logos/", import.meta.url), {
  recursive: true,
});
