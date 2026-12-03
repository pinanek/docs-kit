# Agent Development Guide

A file for [guiding coding agents](https://agents.md/).

## Project guidance

Read [CONTRIBUTING.md](CONTRIBUTING.md) for setup, build commands, checks, and documentation workflows. Run commands from the repository root. Use `just` to list available recipes.

## Solid 2.0

Use the official [Solid for AI tools](https://docs.solidjs.com/guides/ai-tools/) guide and the references shipped with the installed version of `solid-js`.

- Before editing Solid code, read `packages/docskit/node_modules/solid-js/CHEATSHEET.md` and `packages/docskit/node_modules/solid-js/skills/solid-2.0/SKILL.md`.
- When Solid emits a diagnostic, look up its code in `packages/docskit/node_modules/solid-js/skills/reactivity-diagnostics/SKILL.md`.

## Coding Conventions

- Adding empty line between block or a group of code improves readability.
- Only adding tests when explicitly requested.
