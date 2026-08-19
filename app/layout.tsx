import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { site } from "@/content/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

// 中文字型採自托管子集（僅本站實際用字，scripts/subset_fonts.py 產生），
// 避免 Google Fonts 完整 CJK 字集造成 1MB+ 傳輸。
const notoSansTC = localFont({
  variable: "--font-noto-sans-tc",
  src: [
    { path: "../public/fonts/noto-sans-tc-400.woff2", weight: "400" },
    { path: "../public/fonts/noto-sans-tc-700.woff2", weight: "700" },
  ],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://robertoshiu.github.io/bettertechgroup"),
  title: {
    default: `${site.nameZh}｜${site.brand} — ${site.tagline}`,
    template: `%s｜${site.brand} 倍特爾科技集團`,
  },
  description: site.description,
  openGraph: {
    title: `${site.nameZh}｜${site.brand}`,
    description: site.description,
    type: "website",
    locale: "zh_TW",
    images: [{ url: "/media/m-og-01.webp", width: 1200, height: 630 }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.nameZh,
  alternateName: site.nameEn,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "佐敦道5號至秀商業大廈10樓",
    addressLocality: "九龍佐敦",
    addressRegion: "香港",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${notoSansTC.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink font-sans text-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
