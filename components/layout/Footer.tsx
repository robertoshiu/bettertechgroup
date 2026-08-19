import Link from "next/link";
import { nav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      {/* 頂部虹彩細線 */}
      <div
        className="h-px w-full"
        style={{ background: "var(--wafer-gradient)" }}
        aria-hidden
      />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-bold">{site.nameZh}</p>
          <p className="mt-1 font-latin text-xs tracking-wider text-muted">
            {site.nameEn}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {site.address}
          </p>
        </div>
        <nav aria-label="頁尾導覽">
          <p className="mb-3 text-xs tracking-[0.2em] text-accent">連結</p>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted transition-colors hover:text-body"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 text-xs tracking-[0.2em] text-accent">聯絡</p>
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
      <div className="border-t border-line/60 py-5 text-center text-xs text-muted/60">
        © {new Date().getFullYear()} {site.nameEn}
      </div>
    </footer>
  );
}
