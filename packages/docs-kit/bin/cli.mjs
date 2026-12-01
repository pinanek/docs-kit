import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const commands = {
  init: { usage: "init [directory]", description: "Create a starter (default: docs)." },
  version: { usage: "version <id>", description: "Snapshot the current content and navigation." },
  promote: {
    usage: "promote <id>",
    description: "Publish a snapshot as the latest stable documentation.",
  },
  dev: { usage: "dev", description: "Start the development server.", server: true },
  build: { usage: "build", description: "Build static pages and search into dist/." },
  preview: { usage: "preview", description: "Serve the last production build.", server: true },
  check: { usage: "check", description: "Check configuration and component types." },
};

function help(command) {
  const lines = command
    ? [`Usage: docs-kit ${commands[command].usage}`, "", commands[command].description]
    : [
        "Usage: docs-kit <command> [options]",
        "",
        ...Object.values(commands).map(
          ({ usage, description }) => `  ${usage.padEnd(20)}${description}`,
        ),
        "",
        "start is an alias for preview.",
        "Run project commands from the directory containing docs-kit.config.ts.",
      ];

  if (!command || commands[command].server) {
    lines.push(
      "",
      "Server options:",
      "  --host <hostname>     Bind to a hostname.",
      "  -p, --port <port>     Port (default: PORT or 3000).",
    );
  }

  lines.push("", "  -h, --help           Show help.");
  if (!command) lines.push("  -v, --version        Show the package version.");

  return lines.join("\n");
}

export async function runCli(argv, projectRoot = process.cwd()) {
  const [name, ...args] = argv;

  if (!name || ["--help", "-h"].includes(name)) {
    console.log(help());
    return;
  }

  if (["--version", "-v"].includes(name)) {
    const { version } = JSON.parse(
      readFileSync(new URL("../package.json", import.meta.url), "utf8"),
    );
    console.log(version);
    return;
  }

  const command = name === "start" ? "preview" : name;

  if (!Object.hasOwn(commands, command)) {
    throw new Error(`Unknown command: ${name}\nRun docs-kit --help for usage.`);
  }

  const { server } = commands[command];
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: ["init", "version", "promote"].includes(command),
    options: {
      help: { type: "boolean", short: "h" },
      ...(server
        ? {
            host: { type: "string" },
            port: { type: "string", short: "p" },
          }
        : {}),
    },
  });

  if (values.help) {
    console.log(help(command));
    return;
  }

  if (positionals.length > 1) throw new Error(`Usage: docs-kit ${commands[command].usage}`);
  if (["version", "promote"].includes(command) && positionals.length !== 1)
    throw new Error(`Usage: docs-kit ${command} <id>`);

  const port = values.port ?? process.env.PORT ?? "3000";

  if (server && (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535)) {
    throw new Error("Port must be an integer between 1 and 65535.");
  }

  // Help and argument validation never load the framework or create runtime files.
  const actions = await import("./commands.mjs");
  await actions[command]({
    projectRoot,
    directory: positionals[0],
    versionId: positionals[0],
    host: values.host,
    port: Number(port),
  });
}
