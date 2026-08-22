import type { NextConfig } from "next";

// GitHub Pages（專案頁面 https://robertoshiu.github.io/bettertechgroup/）靜態部署設定
const nextConfig: NextConfig = {
  output: "export",
  // 關閉開發模式左下角的 Next.js 指示器按鈕
  devIndicators: false,
  basePath: "/bettertechgroup",
  trailingSlash: true,
  images: {
    // 靜態匯出無圖片最佳化伺服器；自訂 loader 為 /public 資源補上 basePath
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  experimental: {
    // 多個 root layout（app/(zh-tw)、app/[lang]）無單一 layout 可組出全域 404，
    // 改用 app/global-not-found.tsx 直接輸出完整文件
    globalNotFound: true,
  },
};

export default nextConfig;
