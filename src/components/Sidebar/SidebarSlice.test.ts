import { describe, expect, it } from "vitest";
import reducer, {
  clear,
  setSidebarOpenedValue,
} from "@/components/Sidebar/SidebarSlice";

describe("sidebar slice", () => {
  it("opens and closes the sidebar", () => {
    const opened = reducer(undefined, setSidebarOpenedValue(true));

    expect(opened.sidebarOpened).toBe(true);
    expect(reducer(opened, clear()).sidebarOpened).toBe(false);
  });
});
