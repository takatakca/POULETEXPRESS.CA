import { configDefaults, defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

// Node's test runner owns root and archived legacy .test.mjs files; Vitest runs app tests.
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    exclude: [...configDefaults.exclude, "tests/**", "reference/legacy-pouletexpress/tests/**"],
  },
});
