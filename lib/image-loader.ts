import type { ImageLoader } from "next/image";

// GitHub Pages 專案頁面部署於子路徑，next/image 在自訂 loader 下需手動加 basePath
const BASE = "/bettertechgroup";

const imageLoader: ImageLoader = ({ src }) => {
  if (src.startsWith("http")) return src;
  return `${BASE}${src}`;
};

export default imageLoader;
