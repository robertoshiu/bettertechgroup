import Image from "next/image";
import { getContent } from "@/content";
import SectionHeader from "@/components/layout/SectionHeader";
import EquipmentCard from "@/components/ui/EquipmentCard";
import HeroVideo from "@/components/ui/HeroVideo";
import ProcessFlowNav from "@/components/sections/equipment/ProcessFlowNav";
import { FadeUp } from "@/lib/motion";
import type { Locale } from "@/lib/i18n";

export default function EquipmentPage({ locale }: { locale: Locale }) {
  const { equipmentSegments, ui } = getContent(locale);
  const t = ui.equipment;

  return (
    <>
      {/* Hero：pt 補償 fixed navbar 96px */}
      <section className="relative overflow-hidden pt-[96px]">
        <div className="absolute inset-0">
          <Image
            src="/media/m-eq-00.webp"
            alt={t.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <HeroVideo src="/media/v-eq-01.mp4" poster="/media/m-eq-00.webp" />
          <div className="absolute inset-0 bg-ink/80" />
          <div className="bg-grid absolute inset-0" aria-hidden />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {t.heroEyebrow}
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-[44px]">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              {t.heroDesc}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 製程流程導覽 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader {...t.processFlow} />
          <FadeUp>
            <ProcessFlowNav
              segments={equipmentSegments}
              locale={locale}
              label={t.processFlowNavLabel}
            />
          </FadeUp>
        </div>
      </section>

      {/* 九宮格卡片 */}
      <section>
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader {...t.segments} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {equipmentSegments.map((seg) => (
              <FadeUp key={seg.slug}>
                <EquipmentCard seg={seg} locale={locale} ui={ui.common} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
