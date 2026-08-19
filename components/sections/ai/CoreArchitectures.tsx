import Image from "next/image";
import SectionHeader from "@/components/layout/SectionHeader";
import { FadeUp } from "@/lib/motion";

/** §7.2 四大核心架構 */
const architectures = [
  {
    title: "數字孿生",
    subtitle: "Digital Twin",
    image: "/media/m-ai-02.webp",
    desc: "設備腔體 / 產線的即時虛擬映射，支援預測性維護與虛實校正。",
  },
  {
    title: "物理仿真",
    subtitle: "Physics-informed Simulation",
    image: "/media/m-ai-03.webp",
    desc: "DeepONet / PINN 類代理模型，以物理殘差訓練，免大量模擬資料即可推論熱、IR、EM 行為。",
  },
  {
    title: "LithoDreamer",
    subtitle: "生成式黃光製程模型",
    image: "/media/m-ai-04.webp",
    desc: "生成式黃光製程模型，支援曝光條件探索與製程窗優化。",
  },
  {
    title: "ILT 逆光刻技術",
    subtitle: "Inverse Lithography Technology",
    image: "/media/m-ai-04.webp",
    desc: "以逆向設計生成掩模圖形，搭配 GPU 加速收斂，對接先進節點 OPC 需求。",
  },
] as const;

export default function CoreArchitectures() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <SectionHeader
          eyebrow="Core Architectures"
          title="四大核心架構"
          desc="每一項 AI 導入，都建立在這四套核心架構之上，對應不同的製程數據型態與物理問題。"
        />
      </FadeUp>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {architectures.map((item) => (
          <FadeUp key={item.title}>
            <article className="group h-full overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/50">
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.subtitle}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-1 font-latin text-xs uppercase tracking-wider text-accent">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
