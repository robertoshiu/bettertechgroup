import SectionHeader from "@/components/layout/SectionHeader";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { FadeUp } from "@/lib/motion";

/** §7.4 AI 導入流程四步驟（文案見 content/ui.ts 的 ai.processSteps） */
export default function ProcessSteps({ locale }: { locale: Locale }) {
  const ui = getContent(locale).ui.ai;
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <SectionHeader {...ui.process} />
      </FadeUp>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ui.processSteps.map((step, i) => (
          <li key={step.no} className="relative">
            <FadeUp className="h-full rounded-xl border border-line bg-surface p-6">
              <span className="font-latin text-2xl font-bold text-accent">
                {step.no}
              </span>
              <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.desc}
              </p>
            </FadeUp>
            {i < ui.processSteps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-muted/50 lg:block"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
