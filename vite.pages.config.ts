import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * Static build for the shared GitHub Pages preview (no Cloudflare worker, no D1).
 * Run with: npm run build:pages   (VITE_PREVIEW=1, PAGES_BASE=/<repo>/)
 */
export default defineConfig({
  // The Pages build has no Cloudflare runtime; server code is never called in the preview.
  resolve: { alias: { "cloudflare:workers": new URL("./scripts/cloudflare-workers-stub.ts", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1") } },
  base: process.env["PAGES_BASE"] ?? "/",
  plugins: [
    tanstackStart({
      spa: { enabled: true },
      prerender: { enabled: true, crawlLinks: false, filter: (page: { path: string }) => page.path === "/" },
    }),
    viteReact(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});
