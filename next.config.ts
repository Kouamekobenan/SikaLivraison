import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next_prod",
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
