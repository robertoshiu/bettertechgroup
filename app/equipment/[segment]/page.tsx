import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { equipmentSegments } from "@/content/equipment";
import { site } from "@/content/site";
import SectionHeader from "@/components/layout/SectionHeader";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import SegmentSpecTable from "@/components/sections/equipment/SegmentSpecTable";
import SegmentPrevNext from "@/components/sections/equipment/SegmentPrevNext";
import { FadeUp } from "@/lib/motion";

const serviceFlow = ["採購", "拆裝機", "運送", "裝機", "驗收"] as const;

function getSegment(slug: string) {
  return equipmentSegments.find((s) => s.slug === slug);
}

export function generateStaticParams() {
  return equipmentSegments.map((seg) => ({ segment: seg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segment: string }>;
}): Promise<Metadata> {
  const { segment } = await params;
  const seg = getSegment(segment);
  if (!seg) return {};
  return {
    title: `${seg.nameZh} ${seg.nameEn}`,
    description: `${seg.tagline} ${seg.description}`,
  };
}

export default async function EquipmentSegmentPage({
  params,
}: {
  params: Promise<{ segment: string }>;
}) {
  const { segment } = await params;
  const seg = getSegment(segment);
  if (!seg) notFound();

  const index = equipmentSegments.indexOf(seg);
  const prev =
    equipmentSegments[
      (index - 1 + equipmentSegments.length) % equipmentSegments.length
    ];
  const next = equipmentSegments[(index + 1) % equipmentSegments.length];

  return (
    <>
      {/* Hero：pt 補償 fixed navbar 72px */}
      <section className="relative overflow-hidden pt-[72px]">
        <div className="absolute inset-0">
          <Image
            src={seg.image}
            alt={`${seg.nameZh}（${seg.nameEn}）設備情境圖`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/80" />
          <div className="bg-grid absolute inset-0" aria-hidden />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <FadeUp>
            <p className="mb-4">
              <Link
                href="/equipment"
                className="font-latin text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                ← 製程設備總覽
              </Link>
            </p>
            <p className="font-latin text-sm font-semibold text-accent">
              {seg.no}
            </p>
            <h1 className="mt-2 text-4xl font-bold leading-tight md:text-[44px]">
              {seg.nameZh}
              <span className="ml-3 font-latin text-2xl font-medium text-muted md:text-3xl">
                {seg.nameEn}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {seg.tagline}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 製程說明 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <FadeUp>
            <SectionHeader eyebrow="Process" title="製程說明" />
            <p className="max-w-3xl text-[17px] leading-[1.75] text-body">
              {seg.description}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 代理品牌 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader
            eyebrow="Brands"
            title="代理品牌"
            desc="日系原廠正式管道，銷售與維護一體服務。"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {seg.brands.map((brand) => (
              <FadeUp key={brand.name}>
                <div className="h-full rounded-xl border border-line bg-surface p-6">
                  <h3 className="font-latin text-lg font-bold tracking-wide">
                    {brand.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{brand.focus}</p>
                  <div className="mt-4">
                    <Chip>銷售 / 維護</Chip>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 設備規格表（簡化示例版） */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader
            eyebrow="Specifications"
            title="設備規格表"
            desc="各品牌主力機型類別概覽，完整規格隨報價提供。"
          />
          <FadeUp>
            <SegmentSpecTable seg={seg} />
          </FadeUp>
        </div>
      </section>

      {/* AI 整合 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader
            eyebrow="AI Integration"
            title="AI 整合"
            desc="對標 2024–2026 公開發表之代表模型，隨設備導入。"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {seg.ai.map((a) => (
              <FadeUp key={a.model}>
                <div className="h-full rounded-xl border border-line bg-surface p-6">
                  <h3 className="font-latin text-lg font-bold">{a.model}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {a.detail}
                  </p>
                  <p className="tabular mt-4 font-latin text-sm font-medium text-positive">
                    {a.result}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 服務流程 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader
            eyebrow="Service Flow"
            title="服務流程"
            desc="從採購到驗收，單一窗口全程負責。"
          />
          <FadeUp>
            <ol className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-0">
              {serviceFlow.map((step, i) => (
                <li key={step} className="flex flex-1 items-center">
                  <div className="flex flex-1 items-center gap-4 rounded-xl border border-line bg-surface px-5 py-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-latin text-sm text-accent">
                      {i + 1}
                    </span>
                    <span className="font-medium">{step}</span>
                  </div>
                  {i < serviceFlow.length - 1 && (
                    <span
                      className="mx-2 hidden text-muted sm:block"
                      aria-hidden
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </FadeUp>
        </div>
      </section>

      {/* CTA + 段間導覽 */}
      <section>
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <FadeUp>
            <div className="border-wafer rounded-xl p-8 text-center md:p-12">
              <h2 className="text-2xl font-bold md:text-3xl">
                索取此段設備清單與報價
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">
                提供{seg.nameZh}（{seg.nameEn}
                ）新機 / 中古機評估、規格確認與拆裝機運送報價，歡迎來信洽詢。
              </p>
              <div className="mt-8">
                <Button href={`mailto:${site.email}`} external>
                  {site.email}
                </Button>
              </div>
            </div>
          </FadeUp>
          <FadeUp className="mt-12">
            <SegmentPrevNext prev={prev} next={next} />
          </FadeUp>
        </div>
      </section>
    </>
  );
}
