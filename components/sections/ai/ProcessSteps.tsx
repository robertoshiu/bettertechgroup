import SectionHeader from "@/components/layout/SectionHeader";
import { FadeUp } from "@/lib/motion";

/** §7.4 AI 導入流程四步驟 */
const steps = [
  {
    no: "01",
    title: "資料盤點",
    desc: "盤點廠內 FDC 感測時序、檢測影像、晶圓圖與歷史良率資料，評估資料品質與可用性。",
  },
  {
    no: "02",
    title: "模型選型",
    desc: "對標上方基準總表，依資料型態與目標指標選定候選架構，進行小規模驗證。",
  },
  {
    no: "03",
    title: "與設備 FDC/SECS-GEM 介接",
    desc: "打通設備通訊介面與資料管線，完成即時推論與產線系統的部署整合。",
  },
  {
    no: "04",
    title: "上線持續學習",
    desc: "上線後以產線新資料持續再訓練，滾動優化模型表現，維持長期準確度。",
  },
] as const;

export default function ProcessSteps() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <SectionHeader
          eyebrow="Deployment Flow"
          title="AI 導入流程"
          desc="四個步驟，從資料盤點到持續學習，把對標模型真正落地到你的產線。"
        />
      </FadeUp>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <FadeUp key={step.no}>
            <li className="relative h-full rounded-xl border border-line bg-surface p-6">
              <span className="font-latin text-2xl font-bold text-accent">
                {step.no}
              </span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.desc}
              </p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-muted/50 lg:block"
                >
                  →
                </span>
              )}
            </li>
          </FadeUp>
        ))}
      </ol>
    </section>
  );
}
