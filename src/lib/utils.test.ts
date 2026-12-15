import { describe, expect, it, vi } from "vitest";
import type { Post } from "@/lib/posts";
import {
  cn,
  countWords,
  formatDate,
  getReadingTime,
  getTableOfContents,
  sortPosts,
} from "@/lib/utils";

const post = (slug: string, date: string): Post => ({
  slug,
  slugAsParams: slug,
  title: slug,
  description: "",
  date,
  image: "",
  category: "Test",
  published: true,
  body: "",
});

describe("content utilities", () => {
  it("merges Tailwind classes and resolves conflicts", () => {
    expect(cn("px-2", false && "hidden", "px-4")).toBe("px-4");
  });

  it("formats ISO strings and Date objects", () => {
    expect(formatDate("2025-01-02")).toBe("January 2, 2025");
    expect(formatDate(new Date(2025, 0, 2))).toBe("January 2, 2025");
  });

  it("handles missing and invalid dates", () => {
    const error = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);

    expect(formatDate(null)).toBe("No date");
    expect(formatDate("not-a-date")).toBe("Invalid date");
    expect(error).toHaveBeenCalledOnce();

    error.mockRestore();
  });

  it("sorts posts from oldest to newest", () => {
    const posts = [post("new", "2025-01-01"), post("old", "2020-01-01")];

    expect(sortPosts(posts).map(({ slug }) => slug)).toEqual(["old", "new"]);
  });

  it("calculates reading time and word count", () => {
    const content = Array.from({ length: 201 }, () => "word").join(" ");

    expect(getReadingTime(content)).toBe(2);
    expect(countWords(content)).toBe(201);
  });

  it("extracts a table of contents without front matter", () => {
    const markdown = `---\ntitle: Example\n---\n# Main title\n## **Details**\nBody`;

    expect(getTableOfContents(markdown)).toEqual([
      { title: "Main title", slug: "main-title" },
      { title: "Details", slug: "details" },
    ]);
  });
});
