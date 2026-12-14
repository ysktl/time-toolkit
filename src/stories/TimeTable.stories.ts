import type { Meta, StoryObj } from "storybook-web-components-rsbuild";
import { html } from "lit";
import "../components/timeTable";

const meta: Meta = {
  title: "Components/TimeTable",
  tags: ["autodocs"],
  argTypes: {
    currentHour: { control: { type: "number", min: 0, max: 23 } },
  },
};

export default meta;
type Story = StoryObj<{ currentHour: number }>;

export const Day: Story = {
  args: { currentHour: 8 },
  render: ({ currentHour }) =>
    html`<time-table .currentHour=${currentHour}></time-table>`,
};

export const Noon: Story = {
  args: { currentHour: 11 },
  render: ({ currentHour }) =>
    html`<time-table .currentHour=${currentHour}></time-table>`,
};

export const Evening: Story = {
  args: { currentHour: 17 },
  render: ({ currentHour }) =>
    html`<time-table .currentHour=${currentHour}></time-table>`,
};

export const Night: Story = {
  args: { currentHour: 20 },
  render: ({ currentHour }) =>
    html`<time-table .currentHour=${currentHour}></time-table>`,
};
