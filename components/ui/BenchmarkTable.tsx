"use client";

import { useMemo, useState } from "react";
import type { AiBenchmark } from "@/content/ai-benchmarks";

export default function BenchmarkTable({ rows }: { rows: AiBenchmark[] }) {
  const [domain, setDomain] = useState("全部");
  const [query, setQuery] = useState("");
  const [yearDesc, setYearDesc] = useState(true);

  const domains = useMemo(
    () => ["全部", ...Array.from(new Set(rows.map((r) => r.domain)))],
    [rows],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((r) => domain === "全部" || r.domain === domain)
      .filter(
        (r) =>
          !q ||
          [r.model, r.architecture, r.input, r.result]
            .join(" ")
            .toLowerCase()
            .includes(q),
      )
      .sort((a, b) =>
        yearDesc ? b.year.localeCompare(a.year) : a.year.localeCompare(b.year),
      );
  }, [rows, domain, query, yearDesc]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜尋模型、架構、關鍵字…"
          aria-label="搜尋基準模型"
          className="w-64 rounded-lg border border-line bg-surface px-4 py-2 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          aria-label="依領域篩選"
          className="rounded-lg border border-line bg-surface px-3 py-2 text-sm focus:border-accent focus:outline-none"
        >
          {domains.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <button
          onClick={() => setYearDesc(!yearDesc)}
          className="rounded-lg border border-line px-3 py-2 text-sm text-muted hover:border-accent hover:text-body"
        >
          年份 {yearDesc ? "新→舊" : "舊→新"}
        </button>
        <span className="text-xs text-muted/70">{filtered.length} 筆</span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[900px] text-sm">
          <caption className="sr-only">
            AI 對標基準總表：21 項代表模型之架構與量化結果
          </caption>
          <thead className="sticky top-0 bg-surface">
            <tr className="text-left text-xs tracking-wider text-muted">
              <th scope="col" className="px-4 py-3">領域</th>
              <th scope="col" className="px-4 py-3">代表模型（年份）</th>
              <th scope="col" className="px-4 py-3">核心架構</th>
              <th scope="col" className="px-4 py-3">輸入數據特徵</th>
              <th scope="col" className="px-4 py-3">輸出／評估指標</th>
              <th scope="col" className="px-4 py-3">關鍵量化結果</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr
                key={`${r.model}-${i}`}
                className={i % 2 === 0 ? "bg-surface" : "bg-[#0d1320]"}
              >
                <td className="px-4 py-3 text-accent">{r.domain}</td>
                <td className="px-4 py-3 font-medium">
                  {r.model}
                  <span className="ml-1 font-latin text-xs text-muted">
                    {r.year}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{r.architecture}</td>
                <td className="px-4 py-3 text-muted">{r.input}</td>
                <td className="px-4 py-3 text-muted">{r.metrics}</td>
                <td className="tabular px-4 py-3 text-positive">{r.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted/70">
        資料來源：各公開論文／廠商發表（2020–2026）。
      </p>
    </div>
  );
}
