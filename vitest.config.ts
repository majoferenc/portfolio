import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(rootDirectory, "src"),
      "@content": path.resolve(rootDirectory, "content"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      include: [
        "src/lib/utils.ts",
        "src/app/contact/ContactSlice.ts",
        "src/components/Sidebar/SidebarSlice.ts",
        "src/components/CodeBlock.tsx",
        "src/components/input/Input.tsx",
        "src/components/post-item.tsx",
        "src/components/tag.tsx",
        "src/components/ui/button.tsx",
      ],
      thresholds: {
        lines: 75,
        functions: 60,
        branches: 50,
        statements: 75,
      },
    },
  },
});
