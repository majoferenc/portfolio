import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PostItem } from "@/components/post-item";

const meta = {
  title: "Content/PostItem",
  component: PostItem,
  args: {
    slug: "blog/architecture-at-scale",
    title: "Architecture at scale",
    description: "Practical patterns for maintainable cloud-native systems.",
    date: "2025-02-14",
    tags: ["Architecture", "Cloud"],
  },
  decorators: [
    (Story) => (
      <div className="w-[min(48rem,90vw)]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithoutDescription: Story = {
  args: { description: undefined },
};
