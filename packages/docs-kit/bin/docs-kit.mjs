#!/usr/bin/env node
import { runCli } from "./cli.mjs";

try {
  await runCli(process.argv.slice(2));
} catch (error) {
  if (error?.code === "DOCS_KIT_INTERRUPTED") {
    process.exitCode = error.exitCode;
  } else {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
