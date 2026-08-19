import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import SectionHeader from "@/components/layout/SectionHeader";
import { FadeUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "關於我們",
  description:
    "倍特爾科技集團以香港佐敦為樞紐，連結日系先進半導體設備與大中華製造，提供設備採購、拆裝機運送、技術導入、人才培訓與 AI 應用五大經營方向。",
};

const directions = [
  "先進半導體九大主製程設備採購",
  "設備拆裝機及運送服務",
  "先進製程技術導入",
  "先進半導體人才培訓",
  "AI × 先進製造設備技術結合與應用",
];

const timeline = [
  { title: "採購", desc: "日系原廠管道，新機 / 中古機評估與驗機。" },
  { title: "拆裝機", desc: "無塵室級拆機作業，全程防震防護。" },
  { title: "運送", desc: "國際運送、報關與全程保險安排。" },
  { title: "裝機調校", desc: "定位裝機、水平校正與開機驗收。" },
  { title: "技術導入", desc: "製程 recipe 移轉與良率爬坡支援。" },
  { title: "培訓", desc: "操作 / 維護認證課程與 AI 工作坊。" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero（pt 補償 fixed navbar 72px） */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-[72px]">
        <Image
          src="/media/m-about-01.webp"
          alt="半導體無塵室走廊意象"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-16 md:pb-20">
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              About Us
            </p>
            <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-[44px]">
              以香港為樞紐，連結日系先進設備與大中華製造
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* 公司簡介：左文右圖 */}
      <section className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <FadeUp>
          <SectionHeader eyebrow="Company" title="公司簡介" />
        </FadeUp>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <FadeUp>
            <p className="font-latin text-sm tracking-wider text-muted">
              {site.nameEn}
            </p>
            <h3 className="mt-2 text-2xl font-bold">{site.nameZh}</h3>
            <p className="mt-6 leading-relaxed text-muted">
              倍特爾科技集團（{site.brand}）據點位於香港九龍佐敦，地處連結日本設備原廠與大中華製造基地的核心位置。我們專注於先進半導體設備的完整生命週期服務，從源頭採購到裝機量產，由同一支團隊全程負責。
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              面對先進製程與 AI 智慧製造的浪潮，我們以五大經營方向服務晶圓代工、IDM 與封測客戶：
            </p>
            <ul className="mt-6 space-y-3">
              {directions.map((d, i) => (
                <li key={d} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 font-latin text-xs font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
              <Image
                src="/media/m-about-01.webp"
                alt="倍特爾科技集團無塵室設備意象"
                fill
                className="object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 負責人區塊 */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <FadeUp>
            <SectionHeader eyebrow="Founder" title="負責人" />
          </FadeUp>
          <FadeUp>
            <div className="grid items-center gap-10 rounded-xl border border-line bg-surface p-8 md:grid-cols-[320px_1fr] md:gap-12 md:p-12">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-line">
                <Image
                  src="/media/m-about-02.webp"
                  alt={`${site.owner}專業人像示意圖`}
                  fill
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 rounded-md bg-ink/70 px-2 py-1 text-xs text-muted backdrop-blur-sm">
                  示意圖
                </span>
              </div>
              <div>
                <p className="font-latin text-xs uppercase tracking-[0.2em] text-accent">
                  {site.ownerTitle}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{site.owner}</h3>
                <blockquote className="mt-6 border-l-2 border-accent pl-5 text-lg leading-relaxed">
                  「讓每一台設備的價值，從裝機那天延續到量產。」
                </blockquote>
                <p className="mt-6 leading-relaxed text-muted">
                  深耕半導體設備領域多年，Kerwin
                  帶領團隊建立起從採購、拆裝機、運送到技術導入的一條龍服務，堅持以工程師的嚴謹面對每一台設備、每一位客戶。
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-6 inline-block font-latin text-sm text-accent hover:underline"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 核心能力六節點時間軸 */}
      <section className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <FadeUp>
          <SectionHeader
            eyebrow="Capabilities"
            title="核心能力"
            desc="從採購到培訓的六大環節，由同一團隊銜接，資訊不落地、責任不斷點。"
          />
        </FadeUp>
        <FadeUp>
          <ol className="grid gap-8 md:grid-cols-6 md:gap-6">
            {timeline.map((step, i) => (
              <li
                key={step.title}
                className="relative border-l border-line pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-6"
              >
                <span
                  className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-accent md:-top-[5px] md:left-0"
                  aria-hidden
                />
                <p className="font-latin text-xs font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </FadeUp>
      </section>

      {/* 據點資訊 */}
      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <FadeUp>
            <SectionHeader eyebrow="Location" title="據點資訊" />
          </FadeUp>
          <div className="grid items-stretch gap-10 md:grid-cols-2 md:gap-16">
            <FadeUp className="flex">
              <div className="flex flex-1 flex-col justify-center rounded-xl border border-line bg-surface p-8 md:p-10">
                <p className="font-latin text-xs uppercase tracking-[0.2em] text-accent">
                  Hong Kong — Jordan
                </p>
                <h3 className="mt-3 text-xl font-bold">香港佐敦據點</h3>
                <address className="mt-4 leading-relaxed text-muted not-italic">
                  {site.address}
                </address>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  毗鄰港鐵佐敦站，便於往返香港國際機場與珠三角製造基地，是連結日系設備原廠與大中華客戶的前哨站。
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-6 font-latin text-sm text-accent hover:underline"
                >
                  {site.email}
                </a>
              </div>
            </FadeUp>
            <FadeUp>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
                <Image
                  src="/media/m-about-03.webp"
                  alt="佐敦街區抽象地圖意象"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
