import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tag } from "@/components/tag";

const meta = {
  title: "Content/Tag",
  component: Tag,
  args: {
    tag: "Kubernetes",
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Current: Story = { args: { current: true } };
export const WithCount: Story = { args: { count: 8 } };
