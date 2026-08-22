import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/content";
import { brands } from "@/content/site";
import SectionHeader from "@/components/layout/SectionHeader";
import Button from "@/components/ui/Button";
import StatBlock from "@/components/ui/StatBlock";
import EquipmentCard from "@/components/ui/EquipmentCard";
import HeroVideo from "@/components/ui/HeroVideo";
import { FadeUp } from "@/lib/motion";
import { localePath, type Locale } from "@/lib/i18n";
import Marquee from "@/components/sections/home/Marquee";

const container = "mx-auto w-full max-w-[1200px] px-4 md:px-6";

const serviceIcons = [
  // 設備採購
  <path
    key="0"
    d="M3 7h18l-2 12H5L3 7zm4 0a2 2 0 114 0"
  />,
  // 拆裝機及運送
  <path
    key="1"
    d="M3 7h11v10H3zM14 10h4l3 3v4h-7zM7 20a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z"
  />,
  // 先進製程技術導入
  <path
    key="2"
    d="M9 3h6v4h3a1 1 0 011 1v12a1 1 0 01-1 1H6a1 1 0 01-1-1V8a1 1 0 011-1h3V3zm0 8h6m-6 4h6"
  />,
  // 人才培訓
  <path
    key="3"
    d="M12 4L2 9l10 5 10-5-10-5zm-6 8v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"
  />,
];

export default function HomePage({ locale }: { locale: Locale }) {
  const { site, stats, services, equipmentSegments, ui } = getContent(locale);

  return (
    <>
      {/* ── 4.1 Hero ─────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col overflow-hidden pt-[96px]">
        {/* 背景：晶圓虹彩光暈（M-HOME-01）+ 細網格 + 左側壓暗漸層 */}
        <Image
          src="/media/m-home-01.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <HeroVideo src="/media/v-home-01.mp4" poster="/media/m-home-01.webp" />
        <div className="absolute inset-0 bg-grid" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25"
          aria-hidden
        />

        <div className={`relative flex flex-1 items-center ${container}`}>
          <FadeUp className="max-w-2xl py-24">
            <p className="mb-4 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {ui.home.heroEyebrow}
            </p>
            <h1 className="text-[34px] font-bold leading-[1.1] md:text-[56px]">
              {ui.home.heroTitleBefore}
              <span className="text-wafer">{ui.home.heroTitleAccent}</span>
              {ui.home.heroTitleAfter}
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">
              {ui.home.heroDesc}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={localePath(locale, "/equipment")}>
                {ui.home.heroCtaPrimary}
              </Button>
              <Button
                href={`mailto:${site.email}`}
                variant="secondary"
                external
              >
                {ui.home.heroCtaSecondary}
              </Button>
            </div>
          </FadeUp>
        </div>

        {/* 底部：滾動指示 + 服務關鍵字跑馬燈 */}
        <div className="relative border-t border-line/60 py-5">
          <div className={`flex items-center gap-8 ${container}`}>
            <span className="shrink-0 font-latin text-xs uppercase tracking-[0.2em] text-muted/70">
              {ui.home.scrollHint}
            </span>
            <Marquee items={ui.home.marquee} />
          </div>
        </div>
      </section>

      {/* ── 4.2 信任指標列 ───────────────────────────────────── */}
      <section className="border-b border-line">
        <div
          className={`grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:py-20 lg:grid-cols-4 ${container}`}
        >
          {stats.map((s) => (
            <FadeUp key={s.label}>
              <StatBlock value={s.value} label={s.label} />
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── 4.3 九大製程速覽 ─────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className={container}>
          <FadeUp>
            <SectionHeader {...ui.home.equipment} />
          </FadeUp>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {equipmentSegments.map((seg) => (
              <FadeUp key={seg.slug}>
                <EquipmentCard seg={seg} locale={locale} ui={ui.common} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4.4 AI × 設備亮點區 ──────────────────────────────── */}
      <section className="border-y border-line bg-surface py-24 md:py-32">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 ${container}`}
        >
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {ui.home.ai.eyebrow}
            </p>
            <h2 className="text-3xl font-bold leading-tight">
              {ui.home.ai.title}
            </h2>
            <div className="mt-8 space-y-6">
              {ui.home.ai.pillars.map((p) => (
                <div key={p.title}>
                  <h3 className="font-latin text-base font-semibold text-body">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href={localePath(locale, "/ai")}
              className="mt-10 inline-block text-sm font-medium text-accent transition-colors hover:text-body"
            >
              {ui.home.ai.link}
            </Link>
          </FadeUp>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            {ui.home.ai.highlights.map((h) => (
              <FadeUp key={h.label}>
                <StatBlock value={h.value} label={h.label} sub={h.sub} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4.5 服務項目條列 ─────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className={container}>
          <FadeUp>
            <SectionHeader
              eyebrow={ui.home.services.eyebrow}
              title={ui.home.services.title}
              desc={ui.home.services.desc}
            />
          </FadeUp>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <FadeUp key={s.title}>
                <Link
                  href={localePath(locale, "/services")}
                  className="group block h-full rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/50 focus-visible:border-accent/50"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8 text-accent"
                    aria-hidden
                  >
                    {serviceIcons[i]}
                  </svg>
                  <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.desc}
                  </p>
                  <p className="mt-4 text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                    {ui.home.services.cardCta}
                  </p>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4.6 品牌牆 ───────────────────────────────────────── */}
      <section className="border-y border-line py-16 md:py-20">
        <div className={container}>
          <FadeUp>
            <p className="mb-8 text-center font-latin text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              {ui.home.brandWallTitle}
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-6 text-center sm:grid-cols-4 lg:grid-cols-8">
              {brands.map((b) => (
                <li
                  key={b}
                  className="font-latin text-sm font-semibold tracking-wider text-muted/40 transition-colors hover:text-accent"
                >
                  {b}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* ── 4.7 CTA 橫幅 ─────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className={container}>
          <FadeUp>
            <div className="border-wafer flex flex-col items-start gap-6 rounded-xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">
                  {ui.home.cta.title}
                </h2>
                <p className="mt-3 text-muted">{ui.home.cta.desc}</p>
              </div>
              <Button href={`mailto:${site.email}`} external>
                {site.email}
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
