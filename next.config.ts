import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Temporal: "/" va al idioma por defecto (lib/i18n.ts) hasta que exista detección de idioma.
  async redirects() {
    return [{ source: "/", destination: "/es", permanent: false }];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
