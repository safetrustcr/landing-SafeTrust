import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import icon from "astro-icon";

export default defineConfig({
  site: "https://safetrustcr.vercel.app",
  // English at "/", Spanish at "/es/"
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    css: {
      postcss: {
        plugins: [],
      },
    },
  },
  integrations: [
    react(),
    icon({
      include: {
        lucide: [
          "lock",
          "zap",
          "globe",
          "clock",
          "scale",
          "users",
          "wallet",
          "shield-check",
          "coins",
          "eye",
          "sun",
          "moon",
          "monitor",
          "languages",
        ],
      },
    }),
  ],
});
