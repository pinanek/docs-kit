import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { locatePackage } from "./runtime.mjs";

export function runTool(packageName, executable, arguments_, cwd, command) {
  const directory = locatePackage(packageName);
  const manifest = resolve(directory, "package.json");
  const pkg = JSON.parse(readFileSync(manifest, "utf8"));
  const bin = typeof pkg.bin === "string" ? pkg.bin : pkg.bin?.[executable];

  if (typeof bin !== "string") {
    throw new Error(`Missing executable ${executable} in installed package ${packageName}.`);
  }

  return execute(resolve(dirname(manifest), bin), arguments_, cwd, command);
}

function execute(file, arguments_, cwd, command) {
  return new Promise((done, fail) => {
    const child = spawn(process.execPath, [file, ...arguments_], {
      stdio: "inherit",
      cwd,
    });
    const signalHandlers = new Map();
    let interrupted;

    for (const signal of ["SIGINT", "SIGTERM"]) {
      const forward = () => {
        interrupted ??= signal;
        child.kill(signal);
      };
      signalHandlers.set(signal, forward);
      process.on(signal, forward);
    }

    const cleanup = () => {
      for (const [signal, forward] of signalHandlers) process.off(signal, forward);
    };

    child.once("error", (error) => {
      cleanup();
      fail(error);
    });
    child.once("close", (code, signal) => {
      cleanup();

      const interruption = interrupted ?? signal;
      if (["SIGINT", "SIGTERM"].includes(interruption)) {
        fail(
          Object.assign(new Error(`Interrupted by ${interruption}`), {
            code: "DOCS_KIT_INTERRUPTED",
            exitCode: interruption === "SIGINT" ? 130 : 143,
          }),
        );
      } else if (code === 0) done();
      else {
        fail(
          new Error(
            `Docs Kit ${command} failed (${signal ?? code ?? "interrupted"}). See the output above.`,
          ),
        );
      }
    });
  });
}
