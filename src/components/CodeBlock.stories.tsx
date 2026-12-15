import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CodeBlock } from "@/components/CodeBlock";

const meta = {
  title: "Content/CodeBlock",
  component: CodeBlock,
  args: {
    language: "typescript",
    code: `const greeting = "Hello, world";\nconsole.log(greeting);`,
  },
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
