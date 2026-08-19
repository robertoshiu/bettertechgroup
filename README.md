# 倍特爾科技集團官網

BETTER SCIENCE TECHNOLOGY GROUP CO., LIMITED 官方網站。簡約專業的深色科技風，涵蓋九大主製程設備、AI 智慧製造對標基準、四大服務與聯絡詢價。

## 技術棧

Next.js 16（App Router，全站 SSG）+ Tailwind CSS v4 + Framer Motion + TypeScript。

## 指令

```bash
npm run dev    # 本機開發（Turbopack）
npm run build  # 正式建置（15 個路由全靜態預渲染）
npm run lint   # ESLint
```

## 文件

| 文件 | 說明 |
| --- | --- |
| `DESIGN_SPEC.md` | 設計規格書（品牌、色票、頁面區塊） |
| `IMPLEMENTATION_PLAN.md` | 實作計畫書（時程、驗收標準、風險） |
| `MEDIA_PROMPTS.md` | 各頁圖片 / 影片 AI 生成提示詞（編號 M-/V-） |
| `MAINTENANCE.md` | 內容維護與圖片替換手冊 |

## 目錄導覽

- `content/` — 所有文案與資料（公司資訊、九大製程、AI 基準表），改內容只動這裡
- `components/layout|ui|sections/` — 全域版面、UI 元件、各頁區塊
- `public/media/` — 圖片素材（目前為佔位圖，依 `MEDIA_PROMPTS.md` 生成後覆蓋同名檔）
- `lib/motion.tsx` — 全站唯一動效（fadeUp / stagger）
