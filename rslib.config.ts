import { defineConfig } from "@rslib/core";

// Docs: https://rslib.rs/config/
export default defineConfig({
  lib: [{ format: "esm", syntax: "es2021", dts: true }],
  source: {
    entry: { index: "./src/index.ts" },
    decorators: { version: "legacy" },
    tsconfigPath: "./tsconfig.lib.json",
  },
  output: {
    distPath: { root: "./lib" },
    // Inline the dial SVG so the package works without an asset loader on the consumer's side.
    dataUriLimit: { svg: Number.MAX_SAFE_INTEGER },
  },
});
