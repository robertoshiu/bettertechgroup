import Image from "next/image";
import SectionHeader from "@/components/layout/SectionHeader";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { FadeUp } from "@/lib/motion";

/** §7.2 四大核心架構（文案見 content/ui.ts 的 ai.architectureItems） */
export default function CoreArchitectures({ locale }: { locale: Locale }) {
  const ui = getContent(locale).ui.ai;
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <SectionHeader {...ui.architectures} />
      </FadeUp>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ui.architectureItems.map((item) => (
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
