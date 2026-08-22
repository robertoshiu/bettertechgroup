import Image from "next/image";
import { getContent } from "@/content";
import SectionHeader from "@/components/layout/SectionHeader";
import Button from "@/components/ui/Button";
import { FadeUp } from "@/lib/motion";
import { localePath, type Locale } from "@/lib/i18n";

export default function ArVrPage({ locale }: { locale: Locale }) {
  const { ui } = getContent(locale);
  const t = ui.arvr;

  return (
    <>
      {/* Hero：pt 補償 fixed navbar 72px */}
      <section className="relative overflow-hidden pt-[72px]">
        <div className="absolute inset-0">
          <Image
            src="/media/m-arvr-01.webp"
            alt={t.hero.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-ink/80" />
          <div className="bg-grid absolute inset-0" aria-hidden />
        </div>
        <div className="relative mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {t.hero.eyebrow}
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-[44px]">
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              {t.hero.desc}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 四大應用情境 */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <div className="grid gap-6 md:grid-cols-2">
            {t.apps.map((app) => (
              <FadeUp key={app.title}>
                <article className="group h-full overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/50">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={app.image}
                      alt={app.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 md:p-8">
                    <h2 className="text-lg font-bold">{app.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {app.desc}
                    </p>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 導入流程 */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <FadeUp>
            <SectionHeader {...t.flow} />
          </FadeUp>
          <FadeUp>
            <ol className="space-y-3">
              {t.flow.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/40 font-latin text-[11px] text-accent">
                    {i + 1}
                  </span>
                  <span className="text-muted">{step}</span>
                </li>
              ))}
            </ol>
          </FadeUp>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-24">
          <FadeUp>
            <div className="border-wafer flex flex-col items-start justify-between gap-6 rounded-xl p-8 md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="text-2xl font-bold">{t.cta.title}</h2>
                <p className="mt-2 text-sm text-muted">{t.cta.desc}</p>
              </div>
              <Button href={localePath(locale, "/contact")}>
                {t.cta.button}
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
