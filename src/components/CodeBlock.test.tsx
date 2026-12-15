import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CodeBlock } from "@/components/CodeBlock";

const writeText = vi.fn<(text: string) => Promise<void>>();

beforeEach(() => {
  writeText.mockReset();
  writeText.mockResolvedValue();
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
});

describe("CodeBlock", () => {
  it("renders code with its language class", () => {
    const { container } = render(
      <CodeBlock code="const answer = 42;" language="typescript" />,
    );

    expect(screen.getByText("const answer = 42;")).toBeInTheDocument();
    expect(container.querySelector("code")).toHaveClass("language-typescript");
  });

  it("copies code and reports the copied state", async () => {
    render(<CodeBlock code="bun test" />);

    fireEvent.click(screen.getByRole("button", { name: "Copy code" }));

    await waitFor(() => expect(writeText).toHaveBeenCalledWith("bun test"));
  });
});
