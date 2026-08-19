<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# 倍特爾科技集團官網 — 專案約定

- 設計基準：所有視覺與內容以 `DESIGN_SPEC.md` 為準；媒體素材編號對應 `MEDIA_PROMPTS.md`；開發流程依 `IMPLEMENTATION_PLAN.md`。
- 技術棧：Next.js 16（App Router、全站 SSG）+ Tailwind CSS v4 + Framer Motion。
- 內容與程式分離：文案、表格資料一律放 `content/`（`site.ts`、`equipment.ts`、`ai-benchmarks.ts`），元件不硬編碼文案。
- 設計 tokens：色票與字體定義於 `app/globals.css` 的 `@theme`（`ink / surface / line / body / muted / accent / positive`），不要新增重複色票；虹彩漸層只用 `.text-wafer` / `.border-wafer`，每頁至多一處漸層文字。
- 動效：僅使用 `lib/motion.tsx` 的 fadeUp / stagger；遵守 `prefers-reduced-motion`。
- 指令：`npm run dev` / `npm run build` / `npm run lint`。

