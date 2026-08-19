import type { Metadata } from "next";
import Image from "next/image";
import { site, services } from "@/content/site";
import Button from "@/components/ui/Button";
import { FadeUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "服務項目",
  description:
    "倍特爾科技集團四大服務：設備採購、拆裝機及運送、先進製程技術導入、人才培訓，涵蓋先進半導體設備完整生命週期。",
};

interface ServiceDetail {
  image: string;
  alt: string;
  steps: string[];
}

const details: ServiceDetail[] = [
  {
    image: "/media/m-svc-01.webp",
    alt: "設備採購 — 半導體設備評估意象",
    steps: [
      "需求訪談與規格確認",
      "日系原廠管道詢價與機源搜尋",
      "新機 / 中古機現場評估",
      "驗機報告與採購建議",
      "簽約、付款與交機安排",
    ],
  },
  {
    image: "/media/m-svc-02.webp",
    alt: "拆裝機及運送 — 設備搬運防震包裝意象",
    steps: [
      "現場勘查與拆機規劃",
      "無塵室級拆機與標示",
      "防震包裝與真空防護",
      "國際運送、報關與保險",
      "到廠定位與裝機",
      "水平校正與開機確認",
    ],
  },
  {
    image: "/media/m-svc-03.webp",
    alt: "先進製程技術導入 — 製程工程意象",
    steps: [
      "製程現況盤點與差距分析",
      "製程 recipe 移轉與本地化",
      "良率爬坡支援",
      "AI 模型選型與導入",
      "上線驗證與持續優化",
    ],
  },
  {
    image: "/media/m-svc-04.webp",
    alt: "人才培訓 — 半導體訓練課程意象",
    steps: [
      "培訓需求訪談",
      "課程規劃與教材客製",
      "設備操作 / 維護實作訓練",
      "認證考核與結訓",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero（pt 補償 fixed navbar 72px） */}
      <section className="bg-grid border-b border-line pt-[72px]">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Services
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-[44px]">
              服務項目
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              從設備採購、拆裝機運送，到先進製程技術導入與人才培訓 ——
              四大服務涵蓋先進半導體設備的完整生命週期。
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 四大服務：左右交錯版型 */}
      {services.map((svc, i) => {
        const detail = details[i];
        const flipped = i % 2 === 1;
        return (
          <section
            key={svc.title}
            className={`mx-auto max-w-[1200px] px-6 py-24 md:py-32 ${
              i > 0 ? "border-t border-line/60" : ""
            }`}
          >
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <FadeUp className={flipped ? "md:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
                  <Image
                    src={detail.image}
                    alt={detail.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              </FadeUp>
              <FadeUp className={flipped ? "md:order-1" : ""}>
                <p className="font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Service {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight">
                  {svc.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted">{svc.desc}</p>

                <h3 className="mt-10 text-sm font-semibold tracking-wide">
                  服務流程
                </h3>
                <ol className="mt-4 space-y-3">
                  {detail.steps.map((step, j) => (
                    <li key={step} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/40 font-latin text-[11px] text-accent">
                        {j + 1}
                      </span>
                      <span className="text-muted">{step}</span>
                    </li>
                  ))}
                </ol>
              </FadeUp>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-24">
          <FadeUp>
            <div className="border-wafer flex flex-col items-start justify-between gap-6 rounded-xl p-8 md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="text-2xl font-bold">
                  需要設備評估或拆裝機報價？
                </h2>
                <p className="mt-2 text-sm text-muted">
                  來信或來電告知需求，我們將盡快回覆。
                </p>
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
