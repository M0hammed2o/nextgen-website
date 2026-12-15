import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    // The contact form tests exercise the enabled form; the disabled state has its own test.
    env: { VITE_CONTACT_ENABLED: "1" },
    include: ["src/**/*.{test,spec}.{ts,tsx}", "worker/**/*.test.ts"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
