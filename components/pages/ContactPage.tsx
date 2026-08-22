import Image from "next/image";
import { getContent } from "@/content";
import { FadeUp } from "@/lib/motion";
import type { Locale } from "@/lib/i18n";
import ContactForm from "@/components/sections/contact/ContactForm";

export default function ContactPage({ locale }: { locale: Locale }) {
  const { site, ui } = getContent(locale);
  const t = ui.contact;

  return (
    <>
      {/* Hero（pt 補償 fixed navbar 96px） */}
      <section className="bg-grid border-b border-line pt-[96px]">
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

      {/* 左欄聯絡資訊卡 + 右欄詢價表單 */}
      <section className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
        <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <FadeUp>
            <div className="rounded-xl border border-line bg-surface p-8 md:p-10">
              <p className="font-latin text-xs uppercase tracking-[0.2em] text-accent">
                {t.infoEyebrow}
              </p>
              <h2 className="mt-3 text-xl font-bold">{site.nameZh}</h2>
              <p className="mt-1 font-latin text-xs leading-relaxed tracking-wider text-muted">
                {site.nameEn}
              </p>
              <dl className="mt-8 space-y-6 text-sm">
                <div>
                  <dt className="text-xs tracking-[0.2em] text-muted">
                    {t.labelAddress}
                  </dt>
                  <dd className="mt-2 leading-relaxed">
                    <address className="not-italic">{site.address}</address>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.2em] text-muted">
                    {t.labelPhone}
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={site.phoneHref}
                      className="font-latin text-accent hover:underline"
                    >
                      {site.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.2em] text-muted">
                    {t.labelEmail}
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${site.email}`}
                      className="font-latin text-accent hover:underline"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </FadeUp>
          <FadeUp>
            <ContactForm ui={t.form} email={site.email} />
          </FadeUp>
        </div>
      </section>

      {/* 據點城市意象 + 交通說明 */}
      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <FadeUp>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line">
                <Image
                  src="/media/m-contact-01.webp"
                  alt={t.mapImageAlt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </FadeUp>
            <FadeUp>
              <p className="font-latin text-xs uppercase tracking-[0.2em] text-accent">
                {t.directionsEyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-bold">{t.directionsTitle}</h2>
              <p className="mt-4 leading-relaxed text-muted">
                {t.directionsBefore}
                <span className="text-body">{t.directionsStation}</span>
                {t.directionsAfter}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {site.address}
              </p>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
