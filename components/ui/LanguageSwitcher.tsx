"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  htmlLang,
  localeLabel,
  localePath,
  locales,
  splitLocale,
  type Locale,
} from "@/lib/i18n";

/**
 * 語言切換器：以目前路徑對應到各語系的同一頁。
 * usePathname() 於靜態匯出下回傳不含 basePath 的路徑，<Link> 會自動補回。
 */
export default function LanguageSwitcher({
  current,
  label,
  className = "",
}: {
  current: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const { path } = splitLocale(pathname);

  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center ${className}`}
    >
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center">
          {i > 0 && (
            <span className="mx-2 h-3 w-px bg-line" aria-hidden />
          )}
          <Link
            href={localePath(locale, path)}
            // 標籤以該語言自稱書寫，標上 lang 讓瀏覽器挑到有該字的回退字型
            lang={htmlLang[locale]}
            hrefLang={htmlLang[locale]}
            aria-current={locale === current ? "true" : undefined}
            className={
              locale === current
                ? "text-xs font-medium text-accent"
                : "text-xs text-muted transition-colors hover:text-body"
            }
          >
            {localeLabel[locale]}
          </Link>
        </span>
      ))}
    </div>
  );
}
