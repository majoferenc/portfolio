import { describe, expect, it } from "vitest";
import reducer, {
  clear,
  setEmailInputValue,
  setQuote,
} from "@/app/contact/ContactSlice";

describe("contact slice", () => {
  it("stores contact form values", () => {
    const withEmail = reducer(undefined, setEmailInputValue("me@example.com"));
    const withQuote = reducer(withEmail, setQuote("Hello"));

    expect(withQuote).toEqual({
      emailInput: "me@example.com",
      qoute: "Hello",
    });
  });

  it("clears the email while preserving the quote", () => {
    const state = { emailInput: "me@example.com", qoute: "Hello" };

    expect(reducer(state, clear())).toEqual({ emailInput: "", qoute: "Hello" });
  });
});
