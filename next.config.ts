import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // TMDB already serves set sizes, so skip Vercel's resizing
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org" }],
  },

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