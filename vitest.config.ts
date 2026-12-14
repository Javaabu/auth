import { defineConfig } from "vitest/config";

export default defineConfig({
  // TEMPORARY, while @javaabu/onu and @javaabu/forms are linked from ../ (see pnpm-workspace.yaml):
  // one copy of React for the linked packages and their dependencies.
  resolve: {
    dedupe: ["react", "react-dom", "@inertiajs/react"],
    mainFields: ["module", "jsnext:main", "jsnext"],
  },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/js/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/js/setup.ts"],
    server: { deps: { inline: [/@javaabu\//, /radix-ui/, /lucide-react/] } },
  },
});
