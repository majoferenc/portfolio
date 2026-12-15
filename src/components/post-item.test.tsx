import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PostItem } from "@/components/post-item";

describe("PostItem", () => {
  it("renders post metadata, tags, and a canonical link", () => {
    render(
      <PostItem
        slug="blog/testing"
        title="Testing React components"
        description="A practical guide"
        date="2025-02-14"
        tags={["React", "Testing"]}
      />,
    );

    expect(
      screen.getByRole("link", { name: "Testing React components" }),
    ).toHaveAttribute("href", "/blog/testing");
    expect(screen.getByText("A practical guide")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("Testing")).toBeInTheDocument();
    expect(screen.getByText("February 14, 2025")).toBeInTheDocument();
  });
});
