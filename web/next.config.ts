import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera HTML, CSS y JavaScript para publicarlos en un alojamiento estático.
  output: "export",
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
