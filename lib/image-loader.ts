import type { ImageLoader } from "next/image";

const imageLoader: ImageLoader = ({ src }) => {
  if (src.startsWith("http")) return src;
  return src;
};

export default imageLoader;
