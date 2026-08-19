import type { EquipmentSegment } from "@/content/equipment";

/**
 * 設備規格表（簡化版，DESIGN_SPEC.md §6.x）。
 * 三欄：機型類別 / 適用節點 / 關鍵規格。
 * 機型類別由各段 brands 的 focus 衍生；適用節點與關鍵規格為段級示例值。
 * 全表標示「示例資料，實際以報價為準」。
 */
const specBySegment: Record<string, { node: string; spec: string }> = {
  lithography: {
    node: "先進節點至 2nm／GAA",
    spec: "線寬與疊對精度依機型配置",
  },
  etch: {
    node: "28nm–3nm",
    spec: "蝕刻選擇比與均勻性依腔體配置",
  },
  cvd: {
    node: "先進節點薄膜沉積",
    spec: "膜厚均勻性依機型配置",
  },
  bake: {
    node: "全節點適用",
    spec: "溫度均勻性與曲線控制依機型配置",
  },
  "ion-implant": {
    node: "全節點摻雜製程",
    spec: "劑量與能量範圍依機型配置",
  },
  cmp: {
    node: "多層導線平坦化",
    spec: "研磨均勻性與移除率依機型配置",
  },
  clean: {
    node: "全節點適用",
    spec: "微粒與金屬污染控制依機型配置",
  },
  "test-inspection": {
    node: "晶圓級測試與先進封裝",
    spec: "測試通道數與精度依機型配置",
  },
  mask: {
    node: "先進節點掩模",
    spec: "描寫精度與缺陷率依機型配置",
  },
};

export default function SegmentSpecTable({ seg }: { seg: EquipmentSegment }) {
  const { node, spec } = specBySegment[seg.slug];
  return (
    <figure>
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[560px] text-left text-sm">
          <caption className="sr-only">
            {seg.nameZh}設備規格表（示例資料，實際以報價為準）
          </caption>
          <thead>
            <tr className="border-b border-line bg-ink font-latin text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="px-6 py-4 font-medium">
                機型類別
              </th>
              <th scope="col" className="px-6 py-4 font-medium">
                適用節點
              </th>
              <th scope="col" className="px-6 py-4 font-medium">
                關鍵規格
              </th>
            </tr>
          </thead>
          <tbody>
            {seg.brands.map((brand, i) => (
              <tr
                key={brand.name}
                className={i % 2 === 0 ? "bg-surface" : "bg-[#0D1320]"}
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
        ※ 本表為示例資料，僅供評估參考；實際機型、適用節點與規格以正式報價為準。
      </figcaption>
    </figure>
  );
}
