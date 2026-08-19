import Button from "@/components/ui/Button";
import { getContent } from "@/content";
import type { Locale } from "@/lib/i18n";
import { FadeUp } from "@/lib/motion";

/** §7.5 CTA：虹彩細邊框卡片 + mailto 按鈕 */
export default function AiCta({ locale }: { locale: Locale }) {
  const { site, ui } = getContent(locale);
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <div className="border-wafer rounded-xl px-8 py-16 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">{ui.ai.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            {ui.ai.cta.desc}
          </p>
          <div className="mt-8">
            <Button href={`mailto:${site.email}`} external>
              {ui.ai.cta.button}
            </Button>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
