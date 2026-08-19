import type { NextConfig } from "next";

// GitHub Pages（專案頁面 https://robertoshiu.github.io/bettertechgroup/）靜態部署設定
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/bettertechgroup",
  trailingSlash: true,
  images: {
    // 靜態匯出不支援 Next.js 圖片最佳化伺服器，直接輸出原始檔
    unoptimized: true,
  },
};

export default nextConfig;
