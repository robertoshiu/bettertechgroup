"use client";

import { useMemo, useState } from "react";
import type { AiBenchmark, BenchmarkUi } from "@/content/types";
import { fmt } from "@/lib/i18n";

export default function BenchmarkTable({
  rows,
  ui,
}: {
  rows: AiBenchmark[];
  ui: BenchmarkUi;
}) {
  const [domain, setDomain] = useState(ui.allDomains);
  const [query, setQuery] = useState("");
  const [yearDesc, setYearDesc] = useState(true);

  const domains = useMemo(
    () => [ui.allDomains, ...Array.from(new Set(rows.map((r) => r.domain)))],
    [rows, ui.allDomains],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows
      .filter((r) => domain === ui.allDomains || r.domain === domain)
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
  }, [rows, domain, query, yearDesc, ui.allDomains]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ui.searchPlaceholder}
          aria-label={ui.searchAriaLabel}
          className="w-64 rounded-lg border border-line bg-surface px-4 py-2 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
        />
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          aria-label={ui.domainAriaLabel}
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
          {fmt(ui.sortLabel, { order: yearDesc ? ui.sortDesc : ui.sortAsc })}
        </button>
        <span className="text-xs text-muted/70">
          {fmt(ui.count, { n: filtered.length })}
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[900px] text-sm">
          <caption className="sr-only">{ui.caption}</caption>
          <thead className="sticky top-0 bg-surface">
            <tr className="text-left text-xs tracking-wider text-muted">
              <th scope="col" className="px-4 py-3">{ui.headerDomain}</th>
              <th scope="col" className="px-4 py-3">{ui.headerModel}</th>
              <th scope="col" className="px-4 py-3">{ui.headerArchitecture}</th>
              <th scope="col" className="px-4 py-3">{ui.headerInput}</th>
              <th scope="col" className="px-4 py-3">{ui.headerMetrics}</th>
              <th scope="col" className="px-4 py-3">{ui.headerResult}</th>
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
      <p className="mt-3 text-xs text-muted/70">{ui.source}</p>
    </div>
  );
}
