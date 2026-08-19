import Link from "next/link";
import type { EquipmentSegment } from "@/content/equipment";

/**
 * 製程流程導覽：水平九節點流程條（DESIGN_SPEC.md §6.2）。
 * 行動版可橫向捲動；節點以 <Link> 導向對應子頁。
 */
export default function ProcessFlowNav({
  segments,
}: {
  segments: EquipmentSegment[];
}) {
  return (
    <nav aria-label="製程流程導覽" className="-mx-6 overflow-x-auto px-6">
      <ol className="flex min-w-max items-stretch gap-0">
        {segments.map((seg, i) => (
          <li key={seg.slug} className="flex items-center">
            <Link
              href={`/equipment/${seg.slug}`}
              className="group flex flex-col items-center gap-3 rounded-xl border border-line bg-surface px-5 py-4 transition-colors hover:border-accent"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line font-latin text-sm text-accent transition-colors group-hover:border-accent">
                {seg.no}
              </span>
              <span className="whitespace-nowrap text-sm font-medium">
                {seg.nameZh}
              </span>
            </Link>
            {i < segments.length - 1 && (
              <span className="mx-2 text-muted" aria-hidden>
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
