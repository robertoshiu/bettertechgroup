import Image from "next/image";
import { FadeUp } from "@/lib/motion";
import HeroVideo from "@/components/ui/HeroVideo";

/** §7.1 Hero：抽象神經網路 × 晶圓意象（M-AI-01），pt 補償 fixed navbar 72px */
export default function AiHero() {
  return (
    <section className="relative overflow-hidden pt-[72px]">
      <Image
        src="/media/m-ai-01.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <HeroVideo
        src="/media/v-ai-01.mp4"
        poster="/media/m-ai-01.webp"
        className="opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/60 to-ink" />
      <div className="absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[70vh] w-full max-w-[1200px] flex-col justify-center px-6 py-24">
        <FadeUp className="max-w-3xl">
          <p className="mb-4 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            AI Solutions
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-[44px] sm:leading-[1.2]">
            <span className="text-wafer">AI</span>
            ，是每台設備的標準配備
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            從數字孿生、物理仿真到生成式黃光與逆光刻技術，倍特爾將最前沿的
            AI 模型導入九大主製程設備，讓設備從裝機那天起就自帶大腦。
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
