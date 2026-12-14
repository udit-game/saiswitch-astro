import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://saiswitch.com",
  trailingSlash: "never",
  output: "static",
  build: {
    // "auto" inlines small stylesheets directly into <style> tags (eliminating
    // a render-blocking <link> request) and keeps larger ones external with a
    // preload hint so the browser can fetch them early without blocking paint.
    inlineStylesheets: "auto",
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes("/thank-you"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      minify: true,
    },
  },
});
