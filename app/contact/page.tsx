import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { FadeUp } from "@/lib/motion";
import ContactForm from "@/components/sections/contact/ContactForm";

export const metadata: Metadata = {
  title: "聯絡我們",
  description:
    "聯絡倍特爾科技集團：設備採購、拆裝機運送、技術導入、人才培訓與 AI 應用詢價。香港九龍佐敦佐敦道5號至秀商業大廈10樓。",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero（pt 補償 fixed navbar 72px） */}
      <section className="bg-grid border-b border-line pt-[72px]">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <FadeUp>
            <p className="mb-3 font-latin text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Contact
            </p>
            <h1 className="text-3xl font-bold leading-tight md:text-[44px]">
              聯絡我們
            </h1>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              無論是設備採購評估、拆裝機運送報價，或是技術導入與培訓需求，都歡迎直接與我們聯繫。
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
                Contact Info
              </p>
              <h2 className="mt-3 text-xl font-bold">{site.nameZh}</h2>
              <p className="mt-1 font-latin text-xs leading-relaxed tracking-wider text-muted">
                {site.nameEn}
              </p>
              <dl className="mt-8 space-y-6 text-sm">
                <div>
                  <dt className="text-xs tracking-[0.2em] text-muted">地址</dt>
                  <dd className="mt-2 leading-relaxed">
                    <address className="not-italic">{site.address}</address>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.2em] text-muted">
                    手機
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
                    信箱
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
            <ContactForm />
          </FadeUp>
        </div>
      </section>

      {/* 據點地圖意象 + 交通說明 */}
      <section className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-[1200px] px-6 py-24 md:py-32">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <FadeUp>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-line">
                <Image
                  src="/media/m-contact-01.webp"
                  alt="佐敦據點地圖意象"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeUp>
            <FadeUp>
              <p className="font-latin text-xs uppercase tracking-[0.2em] text-accent">
                Location — Jordan, Kowloon
              </p>
              <h2 className="mt-3 text-2xl font-bold">交通說明</h2>
              <p className="mt-4 leading-relaxed text-muted">
                據點位於香港九龍佐敦，搭乘港鐵荃灣線至
                <span className="text-body">佐敦站</span>
                下車後步行約 5 分鐘即可抵達至秀商業大廈。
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
