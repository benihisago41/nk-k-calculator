import react from "@astrojs/react";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? "http://localhost:4321",
  output: "static",
  trailingSlash: "ignore",
  integrations: [react()],
  build: { format: "directory" },
  server: { host: "127.0.0.1" },
  vite: {
    define: { __OC_WEB_LOCALE__: JSON.stringify("ja") },
    cacheDir:
      process.env.NODE_ENV === "production"
        ? "./node_modules/.vite/build"
        : "./node_modules/.vite/dev",
    ssr: { noExternal: [/^@open-calculators\//] },
    server: { host: "127.0.0.1" },
  },
});
