import type { ImageLoader } from "next/image";

import { BASE_PATH as BASE } from "./base-path";

const imageLoader: ImageLoader = ({ src }) => {
  if (src.startsWith("http")) return src;
  return `${BASE}${src}`;
};

export default imageLoader;
