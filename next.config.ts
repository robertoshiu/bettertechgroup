import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,
  trailingSlash: true,

  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },

  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
