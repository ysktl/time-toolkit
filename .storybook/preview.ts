import type { Preview } from "storybook-web-components-rsbuild";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "dark",
      values: [{ name: "dark", value: "#001f3a" }],
    },
  },
};

export default preview;
