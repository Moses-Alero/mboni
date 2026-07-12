import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://mikielbonnici.com",
  integrations: [sitemap(), react()],
  trailingSlash: "always",

  vite: {
    plugins: [tailwindcss()],
  },
});