import Link from "next/link";
import type { EquipmentSegment, EquipmentSegmentUi } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";

/** 子頁底部「上一段 / 下一段」導覽。 */
export default function SegmentPrevNext({
  prev,
  next,
  locale,
  ui,
}: {
  prev: EquipmentSegment;
  next: EquipmentSegment;
  locale: Locale;
  ui: EquipmentSegmentUi["prevNext"];
}) {
  return (
    <nav
      aria-label={ui.navLabel}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <Link
        href={localePath(locale, `/equipment/${prev.slug}`)}
        className="group rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
      >
        <p className="font-latin text-xs uppercase tracking-[0.2em] text-muted">
          {ui.prev}
        </p>
        <p className="mt-2 font-bold">
          {prev.no} {prev.nameZh}
          <span className="ml-2 font-latin text-sm font-medium text-muted">
            {prev.nameEn}
          </span>
        </p>
      </Link>
      <Link
        href={localePath(locale, `/equipment/${next.slug}`)}
        className="group rounded-xl border border-line bg-surface p-6 text-right transition-colors hover:border-accent"
      >
        <p className="font-latin text-xs uppercase tracking-[0.2em] text-muted">
          {ui.next}
        </p>
        <p className="mt-2 font-bold">
          {next.no} {next.nameZh}
          <span className="ml-2 font-latin text-sm font-medium text-muted">
            {next.nameEn}
          </span>
        </p>
      </Link>
    </nav>
  );
}
