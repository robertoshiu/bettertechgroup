"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { nav, site } from "@/content/site";
import { equipmentSegments } from "@/content/equipment";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-ink/70 backdrop-blur-md transition-all ${
        scrolled ? "h-14" : "h-[72px]"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="首頁">
          <Image
            src="/brand/logo-192.png"
            alt="倍特爾科技集團標誌"
            width={36}
            height={36}
            className="rounded-full"
          />
          <span className="text-sm font-bold tracking-wide">
            倍特爾科技 <span className="font-latin text-accent">BETTER</span>
          </span>
        </Link>

        {/* 桌面導覽（「聯絡我們」由右側 CTA 按鈕呈現，導覽列不重複） */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="主選單">
          {nav.filter((item) => item.href !== "/contact").map((item) =>
            item.href === "/equipment" ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="py-2 text-sm text-muted transition-colors hover:text-body"
                >
                  {item.label}
                </Link>
                <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-xl border border-line bg-surface p-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
                    {equipmentSegments.map((seg) => (
                      <li key={seg.slug}>
                        <Link
                          href={`/equipment/${seg.slug}`}
                          className="flex items-baseline gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:bg-line/50 hover:text-body"
                        >
                          <span className="font-latin text-xs text-accent">
                            {seg.no}
                          </span>
                          {seg.nameZh}
                          <span className="font-latin text-xs">{seg.nameEn}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-body"
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            href="/contact"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-body"
          >
            聯絡我們
          </Link>
        </nav>

        {/* 行動版漢堡 */}
        <button
          className="flex h-10 w-10 items-center justify-center md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "關閉選單" : "開啟選單"}
          aria-expanded={open}
        >
          <span className="text-2xl leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* 行動版抽屜 */}
      {open && (
        <nav
          className="border-t border-line bg-ink/95 px-6 py-4 backdrop-blur-md md:hidden"
          aria-label="行動版主選單"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-muted hover:text-body"
            >
              {item.label}
            </Link>
          ))}
          <p className="pt-2 text-xs text-muted/60">{site.nameEn}</p>
        </nav>
      )}
    </header>
  );
}
