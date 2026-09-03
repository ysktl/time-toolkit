import type { StorybookConfig } from "storybook-web-components-rsbuild";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.ts"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "storybook-web-components-rsbuild",
    options: {},
  },
};

export default config;
