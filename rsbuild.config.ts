import { defineConfig } from "@rsbuild/core";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  html: {
    template: "./src/index.html",
    title: "time-toolkit",
  },
  performance: {
    buildCache: true,
  },
  source: {
    decorators: {
      version: "legacy",
    },
  },
});
