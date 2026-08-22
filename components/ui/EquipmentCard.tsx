import Link from "next/link";
import Image from "next/image";
import Chip from "./Chip";
import type { CommonUi, EquipmentSegment } from "@/content/types";
import { fmt, localePath, type Locale } from "@/lib/i18n";

export default function EquipmentCard({
  seg,
  locale,
  ui,
}: {
  seg: EquipmentSegment;
  locale: Locale;
  ui: CommonUi;
}) {
  return (
    <Link
      href={localePath(locale, `/equipment/${seg.slug}`)}
      className="group relative overflow-hidden rounded-xl border border-line bg-surface transition-transform hover:-translate-y-1 focus-visible:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={seg.image}
          alt={fmt(ui.segmentImageAlt, {
            nameZh: seg.nameZh,
            nameEn: seg.nameEn,
          })}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-6">
        <p className="font-latin text-xs text-accent">{seg.no}</p>
        <h3 className="mt-1 text-lg font-bold">
          {seg.nameZh}
          <span className="ml-2 font-latin text-sm font-medium text-muted">
            {seg.nameEn}
          </span>
        </h3>
        <p className="mt-2 text-sm text-muted">
          {seg.brands.map((b) => b.name).join(ui.brandSeparator)}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {seg.ai.slice(0, 2).map((a) => (
            <Chip key={a.model}>{a.model}</Chip>
          ))}
        </div>
        <p className="mt-4 text-sm text-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          {ui.segmentCardCta}
        </p>
      </div>
      {/* hover 時底部浮現虹彩線 */}
      <div
        className="absolute inset-x-0 bottom-0 h-0.5 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "var(--wafer-gradient)" }}
        aria-hidden
      />
    </Link>
  );
}
