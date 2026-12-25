import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";

const site =
  process.env.PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://landing-safe-trust.vercel.app");

export default defineConfig({
  site,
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
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en-US", es: "es-CR" } },
    }),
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
        ],
      },
    }),
  ],
});
