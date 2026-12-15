import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Input from "@/components/input/Input";

const meta = {
  title: "Form/Input",
  component: Input,
  args: {
    id: "email",
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Required: Story = { args: { required: true } };
export const Invalid: Story = {
  args: {
    error: true,
    errorText: "Enter a valid email address.",
  },
};
