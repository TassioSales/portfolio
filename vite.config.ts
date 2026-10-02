import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative paths: the same build works at a domain root and under /portfolio/ on GitHub Pages.
  base: "./",
  plugins: [react(), tailwindcss()],
  server: { port: 5190 },
  preview: { port: 5190 },
});
