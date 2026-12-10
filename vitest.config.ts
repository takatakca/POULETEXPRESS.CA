import { configDefaults, defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

// tests/*.test.mjs use node:test (run by catalogue-ci); vitest runs only src/.
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: { exclude: [...configDefaults.exclude, "tests/**"] },
});
