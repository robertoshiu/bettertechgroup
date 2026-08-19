import type { Metadata } from "next";
import Image from "next/image";
import { equipmentSegments } from "@/content/equipment";
import SectionHeader from "@/components/layout/SectionHeader";
import EquipmentCard from "@/components/ui/EquipmentCard";
import HeroVideo from "@/components/ui/HeroVideo";
import ProcessFlowNav from "@/components/sections/equipment/ProcessFlowNav";
import { FadeUp } from "@/lib/motion";

export const metadata: Metadata = {
  title: "製程設備",
  description:
    "倍特爾科技集團提供先進半導體九大主製程設備——黃光、蝕刻、CVD、烘烤、離子植入、CMP、水洗、檢測、掩模版——之採購、拆裝機運送與 AI 整合服務。",
};

export default function EquipmentPage() {
  return (
    <>
      {/* Hero：pt 補償 fixed navbar 72px */}
      <section className="relative overflow-hidden pt-[72px]">
        <div className="absolute inset-0">
          <Image
            src="/media/m-eq-00.webp"
            alt="晶圓廠全景意象"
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
              Equipment
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-[44px]">
              九大主製程設備
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              從黃光到掩模版，我們代理日系原廠九大主製程設備，提供採購、拆裝機運送、維護與
              AI 整合的一站式服務。
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 製程流程導覽 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader
            eyebrow="Process Flow"
            title="製程流程導覽"
            desc="依先進製程順序排列，點擊任一節點深入了解該段設備與 AI 應用。"
          />
          <FadeUp>
            <ProcessFlowNav segments={equipmentSegments} />
          </FadeUp>
        </div>
      </section>

      {/* 九宮格卡片 */}
      <section>
        <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-24">
          <SectionHeader
            eyebrow="Nine Segments"
            title="設備總覽"
            desc="每段設備皆對應代理品牌與對標 AI 模型，點擊卡片查看完整規格與服務。"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {equipmentSegments.map((seg) => (
              <FadeUp key={seg.slug}>
                <EquipmentCard seg={seg} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
