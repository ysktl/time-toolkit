import { defineConfig } from "@rsbuild/core";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  html: {
    template: "./src/index.html",
    title: "time-toolkit",
  },
  output: {
    // Relative asset URLs, so the demo works under a subpath such as GitHub Pages.
    assetPrefix: "auto",
  },
  performance: {
    buildCache: true,
  },
  source: {
    // src/index.ts is the npm package entry; the demo page has its own.
    entry: { index: "./src/demoPage.ts" },
    decorators: {
      version: "legacy",
    },
  },
});
