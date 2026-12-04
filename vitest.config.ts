import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { blogFotos } from "./vite-plugin-blog-fotos";

export default defineConfig({
  plugins: [react(), blogFotos()],
  test: {
    environment: "jsdom",
    // VG21: Die stille Ländererkennung liest die Zeitzone. Feste Zeitzone, damit kein Test davon abhängt, wo der Rechner steht.
    env: { TZ: "Europe/Berlin" },
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
