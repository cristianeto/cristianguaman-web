import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components stays off until OpenNext fully supports it.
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
