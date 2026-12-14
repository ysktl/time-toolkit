import type { Meta, StoryObj } from "storybook-web-components-rsbuild";
import { html } from "lit";
import "../components/dateDisplay";

const meta: Meta = {
  title: "Components/DateDisplay",
  tags: ["autodocs"],
  argTypes: {
    currentDate: { control: "date" },
  },
};

export default meta;
type Story = StoryObj<{ currentDate: Date }>;

export const Default: Story = {
  args: { currentDate: new Date() },
  render: ({ currentDate }) =>
    html`<date-display .currentDate=${new Date(currentDate)}></date-display>`,
};
