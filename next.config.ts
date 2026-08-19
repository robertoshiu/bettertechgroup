import type { NextConfig } from "next";

// GitHub Pages（專案頁面 https://robertoshiu.github.io/bettertechgroup/）靜態部署設定
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/bettertechgroup",
  trailingSlash: true,
  images: {
    // 靜態匯出無圖片最佳化伺服器；自訂 loader 為 /public 資源補上 basePath
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
};

export default nextConfig;
