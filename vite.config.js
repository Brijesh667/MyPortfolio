import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from /MyPortfolio, so those production
// builds use that base path. Vercel serves from the root, and the dev server
// stays at the root for convenience.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base:
    mode === "development" || process.env.VERCEL ? "/" : "/MyPortfolio/",
  build: {
    outDir: "dist",
  },
}));
