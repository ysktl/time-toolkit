import type { Meta, StoryObj } from "storybook-web-components-rsbuild";
import { html } from "lit";
import "../timeToolkit";

const meta: Meta = {
  title: "Components/TimeToolkit",
  tags: ["autodocs"],
  // The widget is designed to sit in the top-left corner of the page.
  parameters: { layout: "fullscreen" },
  argTypes: {
    date: { control: "date" },
  },
  render: ({ date }) =>
    html`<time-toolkit .date=${date ? new Date(date) : undefined}></time-toolkit>`,
};

export default meta;
type Story = StoryObj<{ date?: Date | number }>;

export const Live: Story = {};

export const Day: Story = {
  args: { date: new Date(2025, 0, 5, 8, 0) },
};

export const Noon: Story = {
  args: { date: new Date(2025, 0, 5, 11, 0) },
};

export const Evening: Story = {
  args: { date: new Date(2025, 0, 5, 17, 0) },
};

export const Night: Story = {
  args: { date: new Date(2025, 0, 5, 20, 0) },
};
