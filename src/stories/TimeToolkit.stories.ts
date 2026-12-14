import type { Meta, StoryObj } from "storybook-web-components-rsbuild";
import { html } from "lit";
import "../timeToolkit";

const meta: Meta = {
  title: "Components/TimeToolkit",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => html`<time-toolkit></time-toolkit>`,
};
