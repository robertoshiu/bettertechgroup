import Image from "next/image";
import { getContent } from "@/content";
import Button from "@/components/ui/Button";
import { FadeUp } from "@/lib/motion";
import { fmt, type Locale } from "@/lib/i18n";

export default function ServicesPage({ locale }: { locale: Locale }) {
  const { site, services, ui } = getContent(locale);
  const t = ui.services;

  return (
    <>
      {/* Hero（pt 補償 fixed navbar 72px） */}
      <section className="bg-grid border-b border-line pt-[72px]">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {t.heroEyebrow}
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-[44px]">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              {t.heroDesc}
            </p>
          </FadeUp>
        </div>
      </section>

      {/* 四大服務：左右交錯版型 */}
      {services.map((svc, i) => {
        const detail = t.details[i];
        const flipped = i % 2 === 1;
        return (
          <section
            key={svc.title}
            className={`mx-auto max-w-[1200px] px-6 py-24 md:py-32 ${
              i > 0 ? "border-t border-line/60" : ""
            }`}
          >
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <FadeUp className={flipped ? "md:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
                  <Image
                    src={detail.image}
                    alt={detail.alt}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </FadeUp>
              <FadeUp className={flipped ? "md:order-1" : ""}>
                <p className="font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  {fmt(t.serviceNo, { no: String(i + 1).padStart(2, "0") })}
                </p>
                <h2 className="mt-3 text-3xl font-bold leading-tight">
                  {svc.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted">{svc.desc}</p>

                <h3 className="mt-10 text-sm font-semibold tracking-wide">
                  {t.flowTitle}
                </h3>
                <ol className="mt-4 space-y-3">
                  {detail.steps.map((step, j) => (
                    <li key={step} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/40 font-latin text-[11px] text-accent">
                        {j + 1}
                      </span>
                      <span className="text-muted">{step}</span>
                    </li>
                  ))}
                </ol>
              </FadeUp>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-24">
          <FadeUp>
            <div className="border-wafer flex flex-col items-start justify-between gap-6 rounded-xl p-8 md:flex-row md:items-center md:p-12">
              <div>
                <h2 className="text-2xl font-bold">{t.cta.title}</h2>
                <p className="mt-2 text-sm text-muted">{t.cta.desc}</p>
              </div>
              <Button href={`mailto:${site.email}`} external>
                {site.email}
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
