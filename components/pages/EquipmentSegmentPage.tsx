import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import SectionHeader from "@/components/layout/SectionHeader";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import SegmentSpecTable from "@/components/sections/equipment/SegmentSpecTable";
import SegmentPrevNext from "@/components/sections/equipment/SegmentPrevNext";
import { FadeUp } from "@/lib/motion";
import { fmt, localePath, type Locale } from "@/lib/i18n";

export default function EquipmentSegmentPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const { site, equipmentSegments, ui } = getContent(locale);
  const t = ui.equipmentSegment;

  const seg = equipmentSegments.find((s) => s.slug === slug);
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
            alt={fmt(ui.common.segmentImageAlt, {
              nameZh: seg.nameZh,
              nameEn: seg.nameEn,
            })}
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
                href={localePath(locale, "/equipment")}
                className="font-latin text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
              >
                {t.backToIndex}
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
            <SectionHeader {...t.process} />
            <p className="max-w-3xl text-[17px] leading-[1.75] text-body">
              {seg.description}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 代理品牌 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader {...t.brands} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {seg.brands.map((brand) => (
              <FadeUp key={brand.name}>
                <div className="h-full rounded-xl border border-line bg-surface p-6">
                  <h3 className="font-latin text-lg font-bold tracking-wide">
                    {brand.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{brand.focus}</p>
                  <div className="mt-4">
                    <Chip>{t.brandChip}</Chip>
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
          <SectionHeader {...t.specs} />
          <FadeUp>
            <SegmentSpecTable seg={seg} ui={t.specTable} />
          </FadeUp>
        </div>
      </section>

      {/* AI 整合 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader {...t.ai} />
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
          <SectionHeader {...t.serviceFlow} />
          <FadeUp>
            <ol className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-0">
              {t.serviceFlowSteps.map((step, i) => (
                <li key={step} className="flex flex-1 items-center">
                  <div className="flex flex-1 items-center gap-4 rounded-xl border border-line bg-surface px-5 py-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-latin text-sm text-accent">
                      {i + 1}
                    </span>
                    <span className="font-medium">{step}</span>
                  </div>
                  {i < t.serviceFlowSteps.length - 1 && (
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
              <h2 className="text-2xl font-bold md:text-3xl">{t.cta.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">
                {fmt(t.cta.desc, {
                  nameZh: seg.nameZh,
                  nameEn: seg.nameEn,
                })}
              </p>
              <div className="mt-8">
                <Button href={`mailto:${site.email}`} external>
                  {site.email}
                </Button>
              </div>
            </div>
          </FadeUp>
          <FadeUp className="mt-12">
            <SegmentPrevNext
              prev={prev}
              next={next}
              locale={locale}
              ui={t.prevNext}
            />
          </FadeUp>
        </div>
      </section>
    </>
  );
}
