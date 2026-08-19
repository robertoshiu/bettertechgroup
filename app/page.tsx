import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site, stats, services, brands } from "@/content/site";
import { equipmentSegments } from "@/content/equipment";
import SectionHeader from "@/components/layout/SectionHeader";
import Button from "@/components/ui/Button";
import StatBlock from "@/components/ui/StatBlock";
import EquipmentCard from "@/components/ui/EquipmentCard";
import HeroVideo from "@/components/ui/HeroVideo";
import { FadeUp } from "@/lib/motion";
import Marquee from "@/components/sections/home/Marquee";

export const metadata: Metadata = {
  description: site.description,
};

const container = "mx-auto w-full max-w-[1200px] px-4 md:px-6";

/* ── 4.1 Hero ─────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden pt-[72px]">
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
            {site.nameEn.replace(" CO., LIMITED", "")}
          </p>
          <h1 className="text-[34px] font-bold leading-[1.1] md:text-[56px]">
            先進製程設備 × <span className="text-wafer">AI</span>
            ，一站到位
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">
            九大主製程設備採購、拆裝機運送、技術導入與人才培訓
            —— 整合最前沿人工智慧應用，領先業界。
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/equipment">探索九大製程設備</Button>
            <Button href={`mailto:${site.email}`} variant="secondary" external>
              聯絡我們
            </Button>
          </div>
        </FadeUp>
      </div>

      {/* 底部：滾動指示 + 服務關鍵字跑馬燈 */}
      <div className="relative border-t border-line/60 py-5">
        <div className={`flex items-center gap-8 ${container}`}>
          <span className="shrink-0 font-latin text-xs uppercase tracking-[0.2em] text-muted/70">
            Scroll ↓
          </span>
          <Marquee />
        </div>
      </div>
    </section>
  );
}

/* ── 4.2 信任指標列 ───────────────────────────────────────── */
function TrustStats() {
  return (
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
  );
}

/* ── 4.3 九大製程速覽 ─────────────────────────────────────── */
function EquipmentGrid() {
  return (
    <section className="py-24 md:py-32">
      <div className={container}>
        <FadeUp>
          <SectionHeader
            eyebrow="Equipment"
            title="九大主製程設備"
            desc="從黃光到掩模版，覆蓋先進製程每一關鍵段落，皆由日系原廠設備與 AI 應用雙軌支撐。"
          />
        </FadeUp>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {equipmentSegments.map((seg) => (
            <FadeUp key={seg.slug}>
              <EquipmentCard seg={seg} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 4.4 AI × 設備亮點區 ──────────────────────────────────── */
const aiHighlights = [
  { value: "98.39%", label: "晶圓圖缺陷分類 Accuracy", sub: "G2LGAN＋CNN" },
  {
    value: "0.035%",
    label: "熱模擬 MAPE",
    sub: "DeepOHeat-v1・訓練加速 62×",
  },
  { value: "-55.06%", label: "ATPG 回溯減少", sub: "InF-ATPG" },
  { value: "-25%", label: "測試時間", sub: "GPU 即時適應性測試" },
] as const;

const aiPillars = [
  {
    title: "數字孿生 Digital Twin",
    desc: "設備腔體與產線的即時虛擬映射，支援預測性維護與虛實校正。",
  },
  {
    title: "物理仿真 Physics-informed Simulation",
    desc: "DeepONet / PINN 代理模型，免大量模擬資料即可推論熱、IR、EM 行為。",
  },
  {
    title: "LithoDreamer・ILT",
    desc: "生成式黃光製程模型與逆光刻技術，對接先進節點 OPC 需求。",
  },
] as const;

function AiHighlight() {
  return (
    <section className="border-y border-line bg-surface py-24 md:py-32">
      <div
        className={`grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 ${container}`}
      >
        <FadeUp>
          <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            AI Solutions
          </p>
          <h2 className="text-3xl font-bold leading-tight">
            每台設備，都有 AI 大腦
          </h2>
          <div className="mt-8 space-y-6">
            {aiPillars.map((p) => (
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
            href="/ai"
            className="mt-10 inline-block text-sm font-medium text-accent transition-colors hover:text-body"
          >
            查看 AI 技術全景 →
          </Link>
        </FadeUp>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {aiHighlights.map((h) => (
            <FadeUp key={h.label}>
              <StatBlock value={h.value} label={h.label} sub={h.sub} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 4.5 服務項目條列 ─────────────────────────────────────── */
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

function Services() {
  return (
    <section className="py-24 md:py-32">
      <div className={container}>
        <FadeUp>
          <SectionHeader
            eyebrow="Services"
            title="服務項目"
            desc="從設備離廠到量產爬坡，一條龍陪伴每一台設備的完整生命週期。"
          />
        </FadeUp>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <FadeUp key={s.title}>
              <Link
                href="/services"
                className="group block h-full rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/50"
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
                <p className="mt-4 text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100">
                  了解服務 →
                </p>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 4.6 品牌牆 ───────────────────────────────────────────── */
function BrandWall() {
  return (
    <section className="border-y border-line py-16 md:py-20">
      <div className={container}>
        <FadeUp>
          <p className="mb-8 text-center font-latin text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            日系合作品牌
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
  );
}

/* ── 4.7 CTA 橫幅 ─────────────────────────────────────────── */
function CtaBanner() {
  return (
    <section className="py-24 md:py-32">
      <div className={container}>
        <FadeUp>
          <div className="border-wafer flex flex-col items-start gap-6 rounded-xl p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">
                需要設備評估或拆裝機報價？
              </h2>
              <p className="mt-3 text-muted">
                來信或來電告知需求，我們將在一個工作天內回覆。
              </p>
            </div>
            <Button href={`mailto:${site.email}`} external>
              {site.email}
            </Button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStats />
      <EquipmentGrid />
      <AiHighlight />
      <Services />
      <BrandWall />
      <CtaBanner />
    </>
  );
}
