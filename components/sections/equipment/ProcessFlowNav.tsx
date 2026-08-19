import Link from "next/link";
import type { EquipmentSegment } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * 製程流程導覽：九節點響應式格線（DESIGN_SPEC.md §6）。
 * 手機 3×3、平板 5+4、桌面（lg）單列 9 欄，任何寬度皆不出現捲軸；
 * 桌面節點間以箭頭符號標示流程順序，節點以 <Link> 導向對應子頁。
 */
export default function ProcessFlowNav({
  segments,
  locale,
  label,
}: {
  segments: EquipmentSegment[];
  locale: Locale;
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <ol className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-5 lg:grid-cols-9 lg:gap-x-4">
        {segments.map((seg, i) => (
          <li key={seg.slug} className="relative">
            <Link
              href={localePath(locale, `/equipment/${seg.slug}`)}
              className="group flex h-full flex-col items-center gap-2 rounded-xl border border-line bg-surface px-2 py-4 text-center transition-colors hover:border-accent"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line font-latin text-sm text-accent transition-colors group-hover:border-accent">
                {seg.no}
              </span>
              {/* 英／日長字（如 Photolithography）在 lg 單列九欄時需可斷字，否則會溢出格線 */}
              <span className="w-full hyphens-auto break-words text-xs font-medium leading-tight sm:text-sm">
                {seg.nameZh}
              </span>
            </Link>
            {i < segments.length - 1 && (
              <span
                className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 text-muted lg:block"
                aria-hidden
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
