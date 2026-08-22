"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type {
  EquipmentSegment,
  NavItem,
  NavUi,
  SiteContent,
} from "@/content/types";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { localePath, splitLocale, type Locale } from "@/lib/i18n";

/** 導覽項目是否為目前頁面；/equipment 對子頁（/equipment/*）也視為啟用 */
function isNavActive(href: string, path: string): boolean {
  if (href === "/equipment") {
    return path === "/equipment" || path.startsWith("/equipment/");
  }
  return path === href || path === `${href}/`;
}

export default function Navbar({
  locale,
  nav,
  segments,
  site,
  ui,
}: {
  locale: Locale;
  nav: NavItem[];
  segments: EquipmentSegment[];
  site: SiteContent;
  ui: NavUi;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [eqOpen, setEqOpen] = useState(false);
  const eqTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { path } = splitLocale(usePathname());

  /** 下拉開關：滑出後延遲 120ms 關閉，避免游標跨越間隙時閃爍 */
  const showEq = () => {
    if (eqTimer.current) clearTimeout(eqTimer.current);
    setEqOpen(true);
  };
  const hideEq = () => {
    if (eqTimer.current) clearTimeout(eqTimer.current);
    eqTimer.current = setTimeout(() => setEqOpen(false), 120);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    const mql = window.matchMedia("(min-width: 768px)");
    const onMqlChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mql.addEventListener("change", onMqlChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      mql.removeEventListener("change", onMqlChange);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md transition-all ${
        scrolled ? "h-[64px]" : "h-[96px]"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
        <Link
          href={localePath(locale, "/")}
          className="group flex items-center gap-2 md:gap-3"
          aria-label={ui.homeAriaLabel}
        >
          <Image
            src="/brand/logo-192.png"
            alt={ui.logoAlt}
            width={192}
            height={192}
            priority
            className={`w-auto transition-all group-hover:drop-shadow-[0_0_12px_rgba(56,189,248,0.45)] ${
              scrolled ? "h-12" : "h-20"
            }`}
          />
          <span className="text-sm font-bold leading-none tracking-wide">
            {ui.brandFirst ? (
              // 品牌字在前時，品牌字才是識別主體；窄螢幕改為隱藏後方的描述字
              <>
                <span className="font-latin text-accent">{site.brand}</span>
                <span className="hidden sm:inline">
                  {" "}
                  {ui.wordmark}
                </span>
              </>
            ) : (
              <>
                {ui.wordmark}{" "}
                <span className="font-latin text-accent hidden sm:inline">
                  {site.brand}
                </span>
              </>
            )}
          </span>
        </Link>

        {/* 桌面導覽（「聯絡我們」由右側 CTA 按鈕呈現，導覽列不重複） */}
        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label={ui.primaryMenuLabel}
        >
          {nav.filter((item) => item.href !== "/contact").map((item) =>
            item.href === "/equipment" ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={showEq}
                onMouseLeave={hideEq}
                onFocus={showEq}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    hideEq();
                  }
                }}
              >
                <Link
                  href={localePath(locale, item.href)}
                  aria-current={
                    isNavActive(item.href, path) ? "page" : undefined
                  }
                  className={`py-2 text-sm transition-colors hover:text-body ${
                    isNavActive(item.href, path) ? "text-body" : "text-muted"
                  }`}
                >
                  {item.label}
                </Link>
                {eqOpen && (
                <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-2">
                  <ul className="glass-float glass-menu rounded-xl p-2">
                    {segments.map((seg) => {
                      const segHref = `/equipment/${seg.slug}`;
                      const segActive =
                        path === segHref || path === `${segHref}/`;
                      return (
                        <li key={seg.slug}>
                          <Link
                            href={localePath(locale, segHref)}
                            aria-current={segActive ? "page" : undefined}
                            onClick={() => setEqOpen(false)}
                            className={`flex items-baseline gap-2 rounded-lg px-3 py-2 text-sm hover:bg-white/10 hover:text-body ${
                              segActive ? "text-body" : "text-muted"
                            }`}
                          >
                            <span className="font-latin text-xs text-accent">
                              {seg.no}
                            </span>
                            {seg.nameZh}
                            <span className="font-latin text-xs">{seg.nameEn}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                aria-current={isNavActive(item.href, path) ? "page" : undefined}
                className={`text-sm transition-colors hover:text-body ${
                  isNavActive(item.href, path) ? "text-body" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
          <LanguageSwitcher current={locale} label={ui.languageSwitcher} />
          <Link
            href={localePath(locale, "/contact")}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-body"
          >
            {ui.contactCta}
          </Link>
        </nav>

        {/* 行動版漢堡 */}
        <button
          ref={buttonRef}
          className="flex h-10 w-10 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? ui.closeMenu : ui.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="text-2xl leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* 行動版抽屜 */}
      {open && (
        <nav
          id="mobile-menu"
          className="max-h-[calc(100dvh-96px)] overflow-y-auto border-t border-line bg-ink/95 px-6 py-4 backdrop-blur-md md:hidden"
          aria-label={ui.mobileMenuLabel}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              onClick={() => setOpen(false)}
              aria-current={isNavActive(item.href, path) ? "page" : undefined}
              className={`block py-3 hover:text-body ${
                isNavActive(item.href, path) ? "text-body" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <LanguageSwitcher
            current={locale}
            label={ui.languageSwitcher}
            className="mt-2 border-t border-line/60 pt-4"
          />
          <p className="pt-4 text-xs text-muted/60">{site.nameEn}</p>
        </nav>
      )}
    </header>
  );
}
