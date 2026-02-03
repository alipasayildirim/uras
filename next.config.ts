import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statik export için gerekli ayar
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
