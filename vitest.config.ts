import { configDefaults, defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

// Preserve the clone test scope; catalogue.test.mjs runs separately with node:test.
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    exclude: [...configDefaults.exclude, "legacy-2026-12-14/**", "tests/catalogue.test.mjs"],
  },
});
