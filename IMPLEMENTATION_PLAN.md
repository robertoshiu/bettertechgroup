# 倍特爾科技集團網站 — 實作計畫書

- 文件版本：v1.0（對應 `DESIGN_SPEC.md` v1.0、`MEDIA_PROMPTS.md` v1.0）
- 文件日期：2026-08-18
- 目的：將設計規格書轉換為可執行的開發計畫，含技術選型、任務分解、時程、驗收標準與風險控管。

---

## 1. 專案範圍

### 1.1 本期交付（Phase 1 上線）

- 15 個路由頁面：首頁、關於我們、設備總覽、9 個設備子頁、AI 智慧製造、服務項目、聯絡我們
- 全站 RWD（1280 / 1024 / 768 / 375 四斷點）、深色主題
- 媒體素材：24 組圖片（WebP 雙解析度）+ 至多 4 組循環短片（H.265/WebM）
- 聯絡表單一期採 `mailto:` 方案
- 繁體中文單語，i18n 架構預留

### 1.2 明確排除（二期以後）

- 後端表單 API / CRM 串接
- 英文 / 簡中版本
- 設備庫存查詢系統、會員功能
- 原廠商標圖檔授權（品牌牆維持純文字）

---

## 2. 技術選型

| 層面 | 選擇 | 理由 |
| --- | --- | --- |
| 框架 | Next.js 15（App Router，全站 SSG） | 純內容站，SSG 效能最佳；未來接 API 不需換架構 |
| 樣式 | Tailwind CSS v4 | 設計系統色票 / 間距直接映射為 design tokens |
| 動畫 | Framer Motion | 僅三種動效（規格書 §11），bundle 可控 |
| 表格篩選 | 自製 React 元件（AI 基準總表） | 21 筆資料量小，不引進 TanStack Table 等重依賴 |
| 圖片 | `next/image` + 自建 `public/media/` | 自動 WebP/AVIF、lazy loading |
| 字體 | `next/font`：Noto Sans TC + Inter | 自托管，免外部請求 |
| 部署 | Vercel 或 Cloudflare Pages（擇一） | 靜態輸出，零維運成本 |
| 分析 | Cloudflare Web Analytics（無 Cookie） | 免 GDPR 橫幅 |

不引入 UI 套件（shadcn/MUI）：元件數少且自訂程度高，自製更符合規格書元件庫定義。

---

## 3. 專案結構

```
bettergroup2/
├─ app/
│  ├─ layout.tsx              # 全域：Navbar / Footer / 字體 / metadata 模板
│  ├─ page.tsx                # 首頁
│  ├─ about/page.tsx
│  ├─ equipment/
│  │  ├─ page.tsx             # 總覽（互動流程條）
│  │  └─ [segment]/page.tsx   # 9 子頁共用 template（generateStaticParams）
│  ├─ ai/page.tsx
│  ├─ services/page.tsx
│  └─ contact/page.tsx
├─ components/
│  ├─ layout/    Navbar.tsx, Footer.tsx, SectionHeader.tsx
│  ├─ ui/        Button.tsx, Card.tsx, Chip.tsx, StatBlock.tsx, DataTable.tsx
│  └─ sections/  Hero.tsx, EquipmentGrid.tsx, BrandWall.tsx, CTABanner.tsx …
├─ content/
│  ├─ equipment/*.ts          # 9 段製程資料（品牌、AI 對標、規格表）
│  ├─ ai-benchmarks.ts        # 21 項 AI 模型基準資料（表格資料源）
│  └─ site.ts                 # 公司資訊、導覽、聯絡（單一資料源）
├─ lib/        motion.ts（統一動效變體）、utils.ts
├─ public/media/              # m-*.webp / v-*.webm（命名對應 MEDIA_PROMPTS 編號）
└─ styles/globals.css         # Tailwind + 虹彩漸層 utilities
```

內容與程式分離：所有文案、表格資料集中於 `content/`，日後改內容不碰元件。

---

## 4. 階段規劃與時程（總計 6 週）

### Phase 0 — 基礎建設（第 1 週，5 天）

| # | 任務 | 產出 | 工時 |
| --- | --- | --- | --- |
| 0.1 | Next.js + Tailwind 初始化、ESLint/Prettier、Git 分支策略 | 可跑的空專案 | 0.5d |
| 0.2 | Design tokens：色票、字級、間距、圓角寫入 Tailwind 設定 | `tailwind.config` | 0.5d |
| 0.3 | 字體接入（Noto Sans TC / Inter）+ 全域 CSS | `layout.tsx` | 0.5d |
| 0.4 | logo.png 衍生素材：去背版、反白版、favicon 組 | `public/brand/` | 0.5d |
| 0.5 | CI：lint + build 檢查、部署管道打通（預覽環境） | 部署流水線 | 1d |
| 0.6 | 媒體生成批次 1：Hero 與紋理類（M-HOME-01、M-OG-01、M-TEX-01、M-AI-01）| 4 組定稿圖 | 1.5d |

### Phase 1 — 設計系統與全域版面（第 2 週）

| # | 任務 | 工時 |
| --- | --- | --- |
| 1.1 | Navbar（毛玻璃、滾動縮高、下拉選單、行動版抽屜） | 1d |
| 1.2 | Footer（三欄 + 虹彩細線） | 0.5d |
| 1.3 | UI 元件：Button / Card / Chip / StatBlock / SectionHeader | 1.5d |
| 1.4 | DataTable（斑馬紋、sticky 表頭、篩選/排序/搜尋） | 1.5d |
| 1.5 | 動效變體庫 + `prefers-reduced-motion` 降級 | 0.5d |

### Phase 2 — 頁面開發（第 3–4 週）

| # | 任務 | 工時 |
| --- | --- | --- |
| 2.1 | 首頁七區塊（Hero / 指標列 / 九宮格 / AI 亮點 / 服務條列 / 品牌牆 / CTA） | 2d |
| 2.2 | 設備子頁 template + 9 段資料建模（`content/equipment/`） | 2d |
| 2.3 | 設備總覽頁（互動流程條 + 九宮格） | 1d |
| 2.4 | AI 頁（核心架構卡 + 基準總表 + 導入流程） | 1.5d |
| 2.5 | 關於我們頁（時間軸、負責人卡、據點） | 1d |
| 2.6 | 服務項目頁（交錯版型 + FAQ 手風琴） | 1d |
| 2.7 | 聯絡我們頁（資訊卡 + mailto 表單 + 地圖意象） | 0.5d |
| 2.8 | 媒體生成批次 2：9 段設備圖（M-EQ-00~09）+ 批次 3：About/Services/Contact | 2d |

### Phase 3 — 打磨與驗收（第 5 週）

| # | 任務 | 工時 |
| --- | --- | --- |
| 3.1 | 圖片最佳化：WebP 轉檔、2x 解析度、LCP 圖 preload | 1d |
| 3.2 | SEO：metadata 模板、OG 圖合成（M-OG-01 + 文字）、sitemap、JSON-LD | 1d |
| 3.3 | 無障礙稽核（對比、焦點、aria、表格 caption）與修正 | 1d |
| 3.4 | 跨瀏覽器 / 裝置測試（四斷點 × 五瀏覽器） | 1d |
| 3.5 | Lighthouse 調優至目標分數 | 1d |

### Phase 4 — 上線（第 6 週）

| # | 任務 | 工時 |
| --- | --- | --- |
| 4.1 | 正式網域 DNS / SSL 設定 | 0.5d |
| 4.2 | 上線檢核清單（§7）全項跑過 | 0.5d |
| 4.3 | 交付文件：內容維護手冊（如何改 `content/`）、媒體替換 SOP | 1d |
| 4.4 | 緩衝 / 客戶驗收修正 | 3d |

---

## 5. 媒體資產產出流程

1. **生成**：依 `MEDIA_PROMPTS.md` 逐編號生成，每張 ≥4 候選。
2. **初選檢核**（對照 §8 檢核表）：構圖留白、無商標文字、虹彩面積 ≤15%。
3. **後製**：裁切至目標比例、必要時局部壓暗供文字疊加。
4. **轉檔**：WebP 品質 82 + 2x 版；檔名小寫對應編號（`m-eq-01.webp`）。
5. **入庫**：放入 `public/media/`，於 `content/` 資料中引用路徑與 alt 文案。
6. **影片**：8 秒內、無聲、≤8MB，輸出 H.265 + WebM 雙格式。

批次順序：Hero 類（P0）→ 設備九段（P1）→ 其餘頁面（P2）→ 可選影片（P3，時程不足可全砍，以靜態圖替代）。

---

## 6. 人力配置

| 角色 | 人數 | 職責 |
| --- | --- | --- |
| 前端工程 | 1 | 全站開發、部署、效能調優 |
| 設計 / 媒體 | 1（可兼） | AI 圖生成篩選、後製、OG 合成、logo 衍生素材 |
| 內容審核 | 客戶方（Kerwin） | 公司資訊、品牌敘述、報價相關文字確認 |

里程碑審查點：Phase 1 末（設計系統定稿）、Phase 2 末（全頁面預覽）、Phase 4 末（正式驗收）。

---

## 7. 驗收標準

### 7.1 功能驗收

- [ ] 15 個路由全部可訪問，無 404 / 死鏈
- [ ] 設備子頁 9 段內容與規格書 §6.1–6.9 一致（品牌、AI 對標無遺漏）
- [ ] AI 基準總表 21 筆資料完整，篩選 / 排序 / 搜尋可用
- [ ] 聯絡表單可正確帶出 mailto 主旨與內文
- [ ] 聯絡資訊（地址 / Kerwin / Email）於 Footer 與聯絡頁一致

### 7.2 非功能驗收（對應規格書 §10）

- [ ] Lighthouse：Performance ≥90、Accessibility ≥95、Best Practices ≥95、SEO 100
- [ ] LCP < 2.5s（4G 節流，首頁與任一設備子頁）
- [ ] 四斷點（1280/1024/768/375）無水平捲軸、無版面破壞
- [ ] 對比度全站 ≥4.5:1；`prefers-reduced-motion` 下無動畫
- [ ] Chrome / Edge / Safari / Firefox 最新兩版 + iOS Safari + Android Chrome 通過

---

## 8. 風險與因應

| 風險 | 機率 | 影響 | 因應 |
| --- | --- | --- | --- |
| AI 生成圖含原廠商標或偽文字 | 高 | 中 | 提示詞已加 no brand markings；每圖人工檢核；殘留者重生成或修圖 |
| 媒體生成進度延遲 | 中 | 中 | 批次分級（P0–P3），P3 影片可全砍；先用佔位圖開發不阻塞 |
| 設備規格表缺真實機型資料 | 高 | 低 | 一期以「示例資料，實際以報價為準」註記；待客戶提供後僅改 `content/` |
| 中文網頁字體載入過大 | 中 | 低 | `next/font` 子集化 + 僅 400/500/700 三字重 |
| 需求範圍蔓延（多語、後端表單） | 中 | 中 | §1.2 已明列排除項；新需求進二期評估 |

---

## 9. 維運與二期規劃

- **日常維運**：SSG 靜態站無伺服器維護；內容異動改 `content/` 重新部署即可（交付維護手冊）。
- **二期候選**：表單後端（接 CRM / Email service）、英文版、設備庫存清單頁、實拍照片替換（M-ABOUT-02、M-CONTACT-01）。
- **每季建議**：AI 基準總表資料更新（該領域模型迭代快，維持「領先業界」形象需持續更新）。
