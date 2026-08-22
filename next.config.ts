import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,

  basePath: basePath || undefined,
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
