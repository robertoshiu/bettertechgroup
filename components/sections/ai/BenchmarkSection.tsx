import SectionHeader from "@/components/layout/SectionHeader";
import BenchmarkTable from "@/components/ui/BenchmarkTable";
import { aiBenchmarks } from "@/content/ai-benchmarks";
import { FadeUp } from "@/lib/motion";

/** §7.3 AI 對標基準總表（篩選 / 排序 / 搜尋由 BenchmarkTable 內建） */
export default function BenchmarkSection() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <SectionHeader
          eyebrow="AI Benchmarks"
          title="AI 對標基準總表"
          desc="彙整 21 項代表模型（2020–2026），涵蓋晶圓圖與 SEM 缺陷分類、良率預測、熱模擬、IR Drop、電遷移、ATPG / BIST、KGD、測試時間、佈局熱點與 e-Beam 複審等領域。支援依領域篩選、依年份排序與關鍵字搜尋。"
        />
      </FadeUp>
      <FadeUp>
        <BenchmarkTable rows={aiBenchmarks} />
      </FadeUp>
    </section>
  );
}
