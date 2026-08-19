import Link from "next/link";
import type { EquipmentSegment } from "@/content/equipment";

/** 子頁底部「上一段 / 下一段」導覽。 */
export default function SegmentPrevNext({
  prev,
  next,
}: {
  prev: EquipmentSegment;
  next: EquipmentSegment;
}) {
  return (
    <nav
      aria-label="製程段間導覽"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <Link
        href={`/equipment/${prev.slug}`}
        className="group rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent"
      >
        <p className="font-latin text-xs uppercase tracking-[0.2em] text-muted">
          ← 上一段
        </p>
        <p className="mt-2 font-bold">
          {prev.no} {prev.nameZh}
          <span className="ml-2 font-latin text-sm font-medium text-muted">
            {prev.nameEn}
          </span>
        </p>
      </Link>
      <Link
        href={`/equipment/${next.slug}`}
        className="group rounded-xl border border-line bg-surface p-6 text-right transition-colors hover:border-accent"
      >
        <p className="font-latin text-xs uppercase tracking-[0.2em] text-muted">
          下一段 →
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
