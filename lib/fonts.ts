import { Inter } from "next/font/google";
import localFont from "next/font/local";

// 中文字型採自托管子集（僅本站實際用字，scripts/subset_fonts.py 產生），
// 避免 Google Fonts 完整 CJK 字集造成 1MB+ 傳輸。
export const notoSansTC = localFont({
  variable: "--font-noto-sans-tc",
  src: [
    { path: "../public/fonts/noto-sans-tc-400.woff2", weight: "400" },
    { path: "../public/fonts/noto-sans-tc-700.woff2", weight: "700" },
  ],
  display: "swap",
});

export const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

// SC/JP 不預載；TC 為根 layout 字型，Next 會在所有語系路由預載（已知取捨）
export const notoSansSC = localFont({
  variable: "--font-noto-sans-sc",
  src: [
    { path: "../public/fonts/noto-sans-sc-400.woff2", weight: "400" },
    { path: "../public/fonts/noto-sans-sc-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});

export const notoSansJP = localFont({
  variable: "--font-noto-sans-jp",
  src: [
    { path: "../public/fonts/noto-sans-jp-400.woff2", weight: "400" },
    { path: "../public/fonts/noto-sans-jp-700.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
