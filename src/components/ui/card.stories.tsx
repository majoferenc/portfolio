import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const meta = {
  title: "UI/Card",
  component: Card,
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Application architecture</CardTitle>
        <CardDescription>Cloud-native systems and delivery.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Designing maintainable platforms from source to production.</p>
      </CardContent>
      <CardFooter>
        <Button>Learn more</Button>
      </CardFooter>
    </Card>
  ),
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
