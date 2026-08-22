import type { ImageLoader } from "next/image";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

const imageLoader: ImageLoader = ({ src }) => {
  if (src.startsWith("http")) return src;
  return `${BASE}${src}`;
};

export default imageLoader;
