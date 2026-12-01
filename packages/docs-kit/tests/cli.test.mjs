import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

test("init scaffolds a standalone app and refuses to overwrite existing files", async () => {
  const directory = await mkdtemp(join(tmpdir(), "docs-kit-test-"));
  const target = join(directory, "docs");
  const cli = resolve("bin/docs-kit.mjs");
  try {
    assert.equal(spawnSync(process.execPath, [cli, "init", target]).status, 0);
    const config = await readFile(join(target, "docs-kit.config.ts"), "utf8");
    assert.match(config, /defineDocs/);
    const second = spawnSync(process.execPath, [cli, "init", target], { encoding: "utf8" });
    assert.equal(second.status, 1);
    assert.match(second.stderr, /nonempty directory/);
    assert.equal(await readFile(join(target, "docs-kit.config.ts"), "utf8"), config);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
