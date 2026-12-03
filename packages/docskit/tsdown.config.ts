import { defineConfig, type UserConfig } from "tsdown";

const config: UserConfig = defineConfig({
  entry: ["src/**/*.ts", "src/**/*.tsx", "!src/**/*.d.ts"],
  root: "src",
  outDir: "dist",
  format: "esm",
  platform: "neutral",
  target: "es2023",
  fixedExtension: false,
  unbundle: true,
  outputOptions: {
    entryFileNames: (chunk) =>
      chunk.facadeModuleId?.endsWith(".tsx") ? "[name].jsx" : "[name].js",
  },
  dts: { generator: "oxc" },
  clean: true,
  deps: {
    // Preserve bare imports (including virtual modules) and copied stylesheets.
    neverBundle: [/^[^./]/, /\.css(?:\?|$)/],
  },
  // Unbundle mode preserves each module's directives; Rolldown warns generically.
  checks: { moduleLevelDirective: false },
  copy: [{ from: ["src/**/*.css", "src/**/*.d.ts"], flatten: false }],
});

export default config;
