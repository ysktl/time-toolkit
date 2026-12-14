import type { Meta, StoryObj } from "storybook-web-components-rsbuild";
import { html } from "lit";
import "../components/hourDisplay";

const meta: Meta = {
  title: "Components/HourDisplay",
  tags: ["autodocs"],
  argTypes: {
    currentHour: { control: { type: "number", min: 0, max: 23 } },
  },
};

export default meta;
type Story = StoryObj<{ currentHour: number }>;

export const Default: Story = {
  args: { currentHour: 9 },
  render: ({ currentHour }) =>
    html`<hour-display .currentHour=${currentHour}></hour-display>`,
};
