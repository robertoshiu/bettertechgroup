import type { EquipmentSegment, EquipmentSegmentUi } from "@/content/types";
import { fmt } from "@/lib/i18n";

/**
 * 設備規格表（簡化版，DESIGN_SPEC.md §6.x）。
 * 三欄：機型類別 / 適用節點 / 關鍵規格。
 * 機型類別由各段 brands 的 focus 衍生；適用節點與關鍵規格為段級示例值
 * （文案見 content/ui.ts 的 equipmentSegment.specTable.rows）。
 * 全表標示「示例資料，實際以報價為準」。
 */
export default function SegmentSpecTable({
  seg,
  ui,
}: {
  seg: EquipmentSegment;
  ui: EquipmentSegmentUi["specTable"];
}) {
  const { node, spec } = ui.rows[seg.slug];
  return (
    <figure>
      <div className="glass overflow-x-auto rounded-xl">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">
            {fmt(ui.caption, { nameZh: seg.nameZh })}
          </caption>
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.05] font-latin text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="px-6 py-4 font-medium">
                {ui.headerModel}
              </th>
              <th scope="col" className="px-6 py-4 font-medium">
                {ui.headerNode}
              </th>
              <th scope="col" className="px-6 py-4 font-medium">
                {ui.headerSpec}
              </th>
            </tr>
          </thead>
          <tbody>
            {seg.brands.map((brand, i) => (
              <tr
                key={brand.name}
                className={i % 2 === 0 ? "glass-row-a" : "glass-row-b"}
              >
                <td className="px-6 py-4">
                  <span className="font-latin font-medium text-accent">
                    {brand.name}
                  </span>
                  <span className="ml-2 text-body">{brand.focus}</span>
                </td>
                <td className="tabular px-6 py-4 font-latin text-muted">
                  {node}
                </td>
                <td className="px-6 py-4 text-muted">{spec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-3 text-[13px] leading-relaxed text-muted">
        {ui.note}
      </figcaption>
    </figure>
  );
}
