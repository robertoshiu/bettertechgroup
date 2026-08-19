import SectionHeader from "@/components/layout/SectionHeader";
import BenchmarkTable from "@/components/ui/BenchmarkTable";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { FadeUp } from "@/lib/motion";

/** §7.3 AI 對標基準總表（篩選 / 排序 / 搜尋由 BenchmarkTable 內建） */
export default function BenchmarkSection({ locale }: { locale: Locale }) {
  const { aiBenchmarks, ui } = getContent(locale);
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <SectionHeader {...ui.ai.benchmarks} />
      </FadeUp>
      <FadeUp>
        <BenchmarkTable rows={aiBenchmarks} ui={ui.benchmark} />
      </FadeUp>
    </section>
  );
}
