import Image from "next/image";
import { getContent } from "@/content";
import SectionHeader from "@/components/layout/SectionHeader";
import { FadeUp } from "@/lib/motion";
import { fmt, type Locale } from "@/lib/i18n";

export default function AboutPage({ locale }: { locale: Locale }) {
  const { site, ui } = getContent(locale);
  const t = ui.about;

  return (
    <>
      {/* Hero（pt 補償 fixed navbar 72px） */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-[72px]">
        <Image
          src="/media/m-about-01.webp"
          alt={t.heroImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-16 md:pb-20">
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {t.heroEyebrow}
            </p>
            <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-[44px]">
              {t.heroTitle}
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* 公司簡介：左文右圖 */}
      <section className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <FadeUp>
          <SectionHeader {...t.company} />
        </FadeUp>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <FadeUp>
            <p className="font-latin text-sm tracking-wider text-muted">
              {site.nameEn}
            </p>
            <h3 className="mt-2 text-2xl font-bold">{site.nameZh}</h3>
            <p className="mt-6 leading-relaxed text-muted">
              {fmt(t.intro1, { brand: site.brand })}
            </p>
            <p className="mt-4 leading-relaxed text-muted">{t.intro2}</p>
            <ul className="mt-6 space-y-3">
              {t.directions.map((d, i) => (
                <li key={d} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 font-latin text-xs font-semibold text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </FadeUp>
          <FadeUp>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
              <Image
                src="/media/m-eq-00.webp"
                alt={t.overviewImageAlt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 核心能力六節點時間軸 */}
      <section className="border-t border-line mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <FadeUp>
          <SectionHeader {...t.capabilities} />
        </FadeUp>
        <FadeUp>
          <ol className="grid gap-8 md:grid-cols-6 md:gap-6">
            {t.timeline.map((step, i) => (
              <li
                key={step.title}
                className="relative border-l border-line pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-6"
              >
                <span
                  className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-accent md:-top-[5px] md:left-0"
                  aria-hidden
                />
                <p className="font-latin text-xs font-semibold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </FadeUp>
      </section>

      {/* 據點資訊 */}
      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <FadeUp>
            <SectionHeader {...t.location} />
          </FadeUp>
          <div className="grid items-stretch gap-10 md:grid-cols-2 md:gap-16">
            <FadeUp className="flex">
              <div className="flex flex-1 flex-col justify-center rounded-xl border border-line bg-surface p-8 md:p-10">
                <p className="font-latin text-xs uppercase tracking-[0.2em] text-accent">
                  {t.locationCard.eyebrow}
                </p>
                <h3 className="mt-3 text-xl font-bold">
                  {t.locationCard.title}
                </h3>
                <address className="mt-4 leading-relaxed text-muted not-italic">
                  {site.address}
                </address>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  {t.locationCard.desc}
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-6 font-latin text-sm text-accent hover:underline"
                >
                  {site.email}
                </a>
              </div>
            </FadeUp>
            <FadeUp>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
                <Image
                  src="/media/m-about-03.webp"
                  alt={t.locationCard.imageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
