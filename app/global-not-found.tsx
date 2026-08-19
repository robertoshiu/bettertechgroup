import type { Metadata } from "next";
import { getContent } from "@/content";
import Button from "@/components/ui/Button";
import { inter, notoSansTC } from "@/lib/fonts";
import { defaultLocale, htmlLang, localePath } from "@/lib/i18n";
import "./globals.css";

// global-not-found 繞過各語系 root layout，直接輸出完整文件（含 <html>/<body>）；
// 未比對到任何路由時一律以預設語系（繁體中文）呈現，故字型與樣式取自 zh-TW 一路。
const locale = defaultLocale;
const { ui } = getContent(locale);

export const metadata: Metadata = {
  title: ui.notFound.title,
};

export default function GlobalNotFound() {
  return (
    <html
      lang={htmlLang[locale]}
      className={`${notoSansTC.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col items-center justify-center gap-6 bg-ink px-6 py-24 text-center font-sans text-body">
        <p className="text-wafer font-latin text-6xl font-bold">404</p>
        <h1 className="text-2xl font-bold">{ui.notFound.title}</h1>
        <p className="max-w-md leading-relaxed text-muted">
          {ui.notFound.desc}
        </p>
        <Button href={localePath(locale, "/")}>{ui.notFound.home}</Button>
      </body>
    </html>
  );
}
