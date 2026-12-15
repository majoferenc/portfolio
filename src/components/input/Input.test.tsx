import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Input from "@/components/input/Input";

describe("Input", () => {
  it("associates its label and accepts user input", async () => {
    const user = userEvent.setup();
    render(
      <Input
        id="email"
        label="Email address"
        name="email"
        type="email"
        required
      />,
    );

    const input = screen.getByRole("textbox", { name: /email address/i });
    await user.type(input, "me@example.com");

    expect(input).toHaveValue("me@example.com");
    expect(input).toBeRequired();
  });

  it("exposes validation errors to assistive technology", () => {
    render(
      <Input
        id="email"
        label="Email address"
        error
        errorText="Enter a valid email address."
      />,
    );

    const input = screen.getByRole("textbox", { name: /email address/i });
    const error = screen.getByText("Enter a valid email address.");

    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Enter a valid email address.");
    expect(error).toHaveAttribute("id", "email-error");
  });
});
