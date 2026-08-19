# 內容維護手冊（非工程人員適用）

本站為靜態生成網站（SSG）。所有文案與資料集中於 `content/` 目錄，修改內容**不需要**碰程式碼。

## 常見修改

| 想改什麼 | 改哪個檔案 | 位置 |
| --- | --- | --- |
| 公司地址 / 負責人 / 信箱 | `content/site.ts` | `site` 物件 |
| 導覽列項目 | `content/site.ts` | `nav` 陣列 |
| 首頁信任指標（9+ / 20+ …） | `content/site.ts` | `stats` 陣列 |
| 品牌牆品牌 | `content/site.ts` | `brands` 陣列 |
| 四大服務標題與說明 | `content/site.ts` | `services` 陣列 |
| 各製程段說明 / 品牌 / AI 對標 | `content/equipment.ts` | `equipmentSegments` 陣列（共 9 段） |
| AI 基準總表（21 筆模型） | `content/ai-benchmarks.ts` | `aiBenchmarks` 陣列 |

改完存檔後重新建置部署即生效（見下方「發佈流程」）。

## 圖片替換 SOP

1. 依 `MEDIA_PROMPTS.md` 的編號生成圖片（例如 `M-EQ-01` → 檔名 `m-eq-01.webp`）。
2. 轉檔為 WebP（品質 82），尺寸依 `MEDIA_PROMPTS.md` 規範（Hero 21:9、卡片 4:3、段落 16:9）。
3. 直接覆蓋 `public/media/` 內同名檔案，**不需要改任何程式**——網站目前使用佔位圖，覆蓋即替換。
4. 目前佔位圖由 `python scripts/gen_placeholders.py` 產生，可重跑復原。

## 發佈流程

```bash
npm run build   # 驗證無誤
```

部署至 Vercel / Cloudflare Pages：推送 git 分支即自動建置發佈；或將 `npm run build` 後的產出依平台指示上傳。

## 字型子集（重要）

中文字型為**自托管子集版**（`public/fonts/noto-sans-tc-400/700.woff2`，各約 160KB），只包含網站實際用到的字。若修改文案後頁面出現缺字（顯示為系統字型），執行：

```bash
python scripts/subset_fonts.py   # 重新收集用字並子集化
npm run build
```

字型原始檔（Noto Sans TC OTF）放在 `scripts/fonts-src/`（已 gitignore），刪除後可依腳本註解重新下載。

## 每季建議

- 更新 `content/ai-benchmarks.ts`：AI 模型迭代快，維持「領先業界」形象需持續更新基準表。
- 檢查 `content/equipment.ts` 的品牌與機型描述是否仍符合實際代理狀況。

## 注意事項

- 聯絡表單目前以 `mailto:` 開啟訪客信箱軟體送出（一期方案）；如需線上表單，屬二期開發。
- 負責人照片（`m-about-02.webp`）與佐敦城市圖（`m-contact-01.webp`）建議替換為實拍素材。
