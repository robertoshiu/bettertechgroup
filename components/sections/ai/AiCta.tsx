import Button from "@/components/ui/Button";
import { site } from "@/content/site";
import { FadeUp } from "@/lib/motion";

/** §7.5 CTA：虹彩細邊框卡片 + mailto 按鈕 */
export default function AiCta() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-6 py-24">
      <FadeUp>
        <div className="border-wafer rounded-xl px-8 py-16 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            預約 AI × 設備健檢評估
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted">
            告訴我們你的設備組合與資料現況，由團隊評估最適合導入的 AI
            架構與預期成效。
          </p>
          <div className="mt-8">
            <Button href={`mailto:${site.email}`} external>
              來信預約評估
            </Button>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
