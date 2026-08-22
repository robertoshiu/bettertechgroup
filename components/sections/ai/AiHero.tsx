import Image from "next/image";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { FadeUp } from "@/lib/motion";
import HeroVideo from "@/components/ui/HeroVideo";

/** §7.1 Hero：抽象神經網路 × 晶圓意象（M-AI-01），pt 補償 fixed navbar 96px */
export default function AiHero({ locale }: { locale: Locale }) {
  const ui = getContent(locale).ui.ai;
  return (
    <section className="relative overflow-hidden pt-[96px]">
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
            {ui.heroEyebrow}
          </p>
          <h1 className="text-4xl font-bold leading-tight sm:text-[44px] sm:leading-[1.2]">
            <span className="text-wafer">{ui.heroTitleAccent}</span>
            {ui.heroTitleAfter}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {ui.heroDesc}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
