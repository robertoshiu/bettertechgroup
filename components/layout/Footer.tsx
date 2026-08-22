import Link from "next/link";
import Image from "next/image";
import type { FooterUi, NavItem, SiteContent } from "@/content/types";
import { fmt, localePath, type Locale } from "@/lib/i18n";

export default function Footer({
  locale,
  nav,
  site,
  ui,
}: {
  locale: Locale;
  nav: NavItem[];
  site: SiteContent;
  ui: FooterUi;
}) {
  return (
    <footer className="footer-bg border-t border-line">
      {/* 頂部虹彩細線 */}
      <div
        className="h-px w-full"
        style={{ background: "var(--wafer-gradient)" }}
        aria-hidden
      />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/brand/logo-512.png"
              alt={ui.logoAlt}
              width={512}
              height={512}
              className="h-[108px] w-auto"
            />
            <div>
              <p className="font-bold">{site.nameZh}</p>
              <p className="mt-1 font-latin text-xs tracking-wider text-muted">
                {site.nameEn}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {site.address}
          </p>
        </div>
        <nav aria-label={ui.navLabel}>
          <p className="mb-3 text-xs tracking-[0.2em] text-accent">
            {ui.linksTitle}
          </p>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  className="text-sm text-muted transition-colors hover:text-body"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-xs tracking-[0.2em] text-accent">
            {ui.contactTitle}
          </p>
          <a
            href={site.phoneHref}
            className="block font-latin text-sm text-muted transition-colors hover:text-body"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="mt-2 inline-block font-latin text-sm text-accent hover:underline"
          >
            {site.email}
          </a>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 border-t border-line/60 py-5 text-center sm:flex-row sm:gap-5">
        <p className="text-xs text-muted/60">
          {fmt(ui.copyright, {
            year: new Date().getFullYear(),
            company: site.nameEn,
          })}
        </p>
        <p className="flex items-center gap-2 text-xs text-muted">
          {ui.credit}
          <a
            href="https://shinylogic.pages.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="glass relative inline-flex rounded-lg p-1 transition-opacity hover:opacity-90"
            aria-label={ui.creditName}
          >
            {/* 白底 logo 以毛玻璃相框收邊，並壓低亮度與飽和度融入深色頁尾 */}
            <Image
              src="/brand/xyl-logo.png"
              alt={ui.creditName}
              width={371}
              height={288}
              className="h-16 w-auto rounded-md opacity-85 brightness-[0.88] contrast-[1.05] saturate-[1.1]"
            />
            {/* 內側暈影：讓白底邊緣柔和地沉入背景 */}
            <span
              className="pointer-events-none absolute inset-1 rounded-md shadow-[inset_0_0_28px_rgba(7,10,17,0.55)]"
              aria-hidden
            />
          </a>
        </p>
      </div>
    </footer>
  );
}
