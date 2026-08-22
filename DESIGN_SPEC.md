# 倍特爾科技集團 — 官方網站設計規格書

- 文件版本：v1.0
- 文件日期：2026-08-18
- 適用範圍：企業官方網站（桌面 / 平板 / 手機 RWD）
- 語言：繁體中文為主，英文並列（品牌名、專有名詞）

---

## 1. 專案概述

### 1.1 公司資訊

| 項目 | 內容 |
| --- | --- |
| 中文公司名 | 倍特爾科技集團有限公司 |
| 英文公司名 | BETTER SCIENCE TECHNOLOGY GROUP CO., LIMITED |
| 品牌簡稱 | BETTER |
| 地址 | 香港九龍佐敦佐敦道5號至秀商業大廈10樓 |
| 負責人 | 蘇益宏（Kerwin） |
| 聯絡信箱 | Masuhiro@bettertechgroup.com |
| 聯絡手機 | +86-136-3266-5441 |

### 1.2 業務定位

先進半導體九大主製程設備之採購、拆裝機及運送服務、先進製程技術導入、先進半導體人才培訓，以及 AI 搭配先進製造設備技術的結合與應用。

### 1.3 設計目標

- **簡約（Minimal）**：大留白、低雜訊、單一視覺焦點，讓設備與技術內容成為主角。
- **專業（Professional）**：嚴謹的網格系統、精確的數據呈現、可信的產業用語。
- **前沿（Cutting-edge）**：以品牌 Logo 的晶圓虹彩為記憶點，搭配深色科技底蘊，傳達「AI × 先進製程」的領先形象。

### 1.4 目標受眾

- 晶圓代工廠、IDM、封測廠之設備 / 採購 / 製程工程主管
- 半導體設備原廠（日系品牌）之合作窗口
- 欲導入先進製程與 AI 應用的製造業決策者
- 半導體人才培訓需求方（企業 / 學研機構）

---

## 2. 品牌識別系統

### 2.1 設計概念

品牌 Logo 為一枚晶圓剪影：彩虹干涉色晶圓網格 + 電路走線字體「BETTER」。網站視覺以此為核心：

- 以**深色近黑**為基底，象徵無塵室暗房與高科技質感。
- 以**晶圓虹彩漸層**作為唯一的裝飾性元素，僅用於 Hero、分隔線、關鍵數字、按鈕 hover 等焦點位置，避免滿版彩虹造成廉價感。
- 其餘介面維持黑白灰階 + 單一科技藍，落實「簡約專業」。

### 2.2 色彩規範

| 角色 | 色票 | 用途 |
| --- | --- | --- |
| Primary Dark | `#0A0E17` | 全域底色（深色模式為預設） |
| Surface | `#111827` | 卡片、區塊底 |
| Surface Border | `#1F2937` | 卡片邊線、分隔線 |
| Text Primary | `#F3F4F6` | 標題、內文 |
| Text Secondary | `#9CA3AF` | 次要說明、meta 資訊 |
| Accent Blue | `#38BDF8` | 連結、互動元素、icon |
| Wafer Gradient | `linear-gradient(120deg, #F59E0B, #EF4444, #8B5CF6, #3B82F6, #10B981)` | 品牌漸層：Hero 光暈、關鍵字 underline、CTA hover |
| Success / Data | `#34D399` | 數據正向指標 |

使用原則：

- 彩虹漸層面積不得超過任一視窗畫面的 15%。
- 正文對比度 ≥ WCAG AA（4.5:1）。

### 2.3 字體規範

| 用途 | 字體 | 說明 |
| --- | --- | --- |
| 中文標題 / 內文 | Noto Sans TC（400/500/700） | 開源、跨平台一致 |
| 英文 / 數字 | Inter（400/500/600/700） | 數據、規格表首選 |
| 點綴字（大標關鍵字） | Inter 700 + 虹彩漸層文字 | 每頁至多 1 處 |

字級階層（桌面）：

- Display：56px / 1.1（首頁 Hero）
- H1：44px / 1.2
- H2：32px / 1.25
- H3：24px / 1.3
- Body：17px / 1.75
- Caption：13px / 1.5（表格註記、來源）

行動端字級 ×0.75（Display 縮為 34px）。

### 2.4 格線與間距

- 12 欄格線，最大內容寬 1200px，左右 padding 24px（桌面）/ 16px（行動）。
- 8px 基礎間距系統：區塊垂直間距 96 / 128px，卡片內距 24 / 32px。
- 圓角：卡片 12px、按鈕 8px、晶圓相關圖形可全圓。
- 陰影：僅 hover 時使用 `0 8px 32px rgba(0,0,0,0.45)`，常態無陰影（扁平專業）。

### 2.5 元件庫（全域）

1. **Navbar**：固定頂部，毛玻璃（`backdrop-filter: blur(12px)` + `rgba(10,14,23,0.7)`）。左 Logo（去背字標 80px）+「倍特爾科技集團 BETTER」，右導覽 + 「聯絡我們」CTA。滾動後高度由 96px 縮至 64px（Logo 同步縮至 48px）。
2. **Footer**：三欄——公司資訊（中英名、香港地址）、快速連結、聯絡（手機 / Email，不顯示聯絡人姓名）。底部細虹彩漸層線（1px）。
3. **Section Header**：左對齊「英文小標（CAPS, Accent Blue, letter-spacing 0.2em）+ 中文 H2 + 一行說明」。
4. **Equipment Card**：品牌 logo 區（灰階、hover 彩色）、製程段名稱、代理品牌、AI 標籤 chip、「查看詳情 →」。
5. **Data Table**：規格 / AI 基準表格，斑馬紋 `#111827` / `#0D1320`，表頭 sticky，數字右對齊等寬字體（`font-variant-numeric: tabular-nums`）。
6. **Stat Block**：大數字（虹彩漸層字）+ 指標說明，用於 AI 成效量化。
7. **CTA Button**：Primary 為 Accent Blue 實心；Secondary 為 1px 邊框幽靈鈕；hover 時邊框過渡為虹彩漸層。
8. **Chip / Tag**：AI 技術標籤（如 `Digital Twin`、`ILT`），Accent Blue 10% 透明底。

---

## 3. 資訊架構（Sitemap）

```
首頁 Home
├─ 關於我們 About
├─ 製程設備 Equipment（總覽）
│   ├─ 01 黃光製程 Lithography
│   ├─ 02 蝕刻製程 Etch
│   ├─ 03 化學氣相沉積 CVD
│   ├─ 04 烘烤製程 Bake
│   ├─ 05 離子植入 Ion Implant
│   ├─ 06 CMP 研磨
│   ├─ 07 晶圓水洗 Clean
│   ├─ 08 晶圓檢測 Test & Inspection
│   └─ 09 掩模版製程 Mask
├─ AI 智慧製造 AI Solutions
├─ 服務項目 Services（採購 / 拆裝機與運送 / 技術導入 / 人才培訓）
└─ 聯絡我們 Contact
```

導覽列項目：關於我們 / 製程設備（下拉九項）/ AI 智慧製造 / 服務項目 / 聯絡我們。

---

## 4. 首頁規格

### 4.1 Hero 區（100vh）

- 背景：深色底 + 右側 45% 面積的晶圓虹彩光暈（媒體素材 M-HOME-01），疊加細網格線（透明度 6%）。
- 文案（左對齊）：
  - 英文小標：`BETTER SCIENCE TECHNOLOGY GROUP`
  - 主標：**先進製程設備 × AI，一站到位**（「AI」以虹彩漸層字呈現）
  - 副標：九大主製程設備採購、拆裝機運送、技術導入與人才培訓 —— 整合最前沿人工智慧應用，領先業界。
  - CTA：`探索九大製程設備`（Primary）、`聯絡我們`（Secondary）
- 底部：向下滾動指示 + 五大服務關鍵字跑馬燈（採購・拆裝機運送・技術導入・人才培訓・AI 應用）。

### 4.2 信任指標列

四個 Stat Block：`9+ 主製程設備段`、`20+ 日系原廠品牌`、`AI 模型 20+ 項對標導入`、`HK 香港據點服務大中華`。

### 4.3 九大製程速覽

- 3×3 Equipment Card 網格（行動端單欄）。
- 每卡：製程編號（01–09）、中文段名、英文段名、代理品牌、一張代表圖（見媒體清單 M-HOME-02 ~ M-HOME-10）。
- 卡片 hover：圖片微放大 1.03、底部浮現虹彩 2px 線。

### 4.4 AI × 設備亮點區

- 左：標題「每台設備，都有 AI 大腦」+ 三行說明（數字孿生 / 物理仿真 / LithoDreamer・ILT）。
- 右：四個代表量化數據 Stat Block：
  - 缺陷分類 Accuracy **98.39%**（G2LGAN＋CNN）
  - 熱模擬 MAPE **0.035%**、訓練加速 **62×**（DeepOHeat-v1）
  - ATPG 回溯減少 **55.06%**（InF-ATPG）
  - 測試時間 **-25%**（GPU 即時適應性測試）
- CTA：`查看 AI 技術全景 →` 連至 AI 頁。

### 4.5 服務項目條列

四欄 icon + 標題 + 兩行說明：設備採購 / 拆裝機與運送 / 先進製程技術導入 / 人才培訓。連至服務頁。

### 4.6 品牌牆

日系合作品牌灰階文字牆：NIKON、CANON、TEL、DNS、SAMCO、KE、MATSUSHITA、TAZMO、ULVAC、NISSIN、EBARA、ACCRETECH、ADVANTEST、LASERTECHNIK、NUFLARE、JEOL。（以文字 logo 呈現，避免商標授權圖檔問題；hover 轉彩色。）

### 4.7 CTA 橫幅

虹彩漸層細邊框卡片：「需要設備評估或拆裝機報價？」+ `Masuhiro@bettertechgroup.com` 按鈕。

---

## 5. 關於我們頁規格

1. **Hero**：H1「以香港為樞紐，連結日系先進設備與大中華製造」+ 公司外觀 / 無塵室意象圖（M-ABOUT-01）。
2. **公司簡介**：兩欄（左文右圖）。文字涵蓋：公司中英文名、香港佐敦據點、五大經營方向。
3. **負責人區塊**：深色卡片——蘇益宏（Kerwin），職稱「集團負責人」，一句話理念（例：「讓每一台設備的價值，從裝機那天延續到量產。」），聯絡信箱。配專業人像示意圖（M-ABOUT-02）。
4. **核心能力時間軸**：採購 → 拆裝機 → 運送 → 裝機調校 → 技術導入 → 培訓，六節點橫向時間軸（行動端直向）。
5. **據點資訊**：地址卡片 + 簡化地圖意象（M-ABOUT-03，佐敦街區抽象地圖）。

---

## 6. 製程設備總覽頁規格

1. **Hero**：H1「九大主製程設備」+ 晶圓廠全景意象（M-EQ-00）。
2. **製程流程導覽**：互動式水平流程條——黃光 → 蝕刻 → CVD → 烘烤 → 離子植入 → CMP → 水洗 → 檢測 → 掩模版，點擊節點跳轉對應子頁。
3. **九宮格卡片**：同首頁 4.3，但每卡增加「AI 應用」一行列出對應標籤。

### 6.x 設備子頁共用版型（9 頁共用一套 template）

| 區塊 | 內容 |
| --- | --- |
| Hero | 編號 + 中英文段名 + 一句定位 + 該段設備情境圖 |
| 製程說明 | 200 字內：此段在先進製程中的角色 |
| 代理品牌 | 品牌卡（品牌名 + 主力機型類別 + 服務：銷售 / 維護） |
| 設備規格表 | 機型類別 / 適用節點 / 關鍵規格 / 備註（示例資料，實際以報價為準） |
| AI 整合 | 對標 AI 模型卡：模型名、架構、量化成效（取自第 8 章對照） |
| 服務流程 | 採購 → 拆裝機 → 運送 → 裝機 → 驗收 五步驟條 |
| CTA | 「索取此段設備清單與報價」mailto:Masuhiro@bettertechgroup.com |

### 6.1 黃光製程（Lithography）

- 品牌：NIKON 全系列曝光機、CANON 全系列曝光機（含奈米壓印 NIL）、TEL 旋塗顯影機、DNS 旋塗顯影機。
- AI 對標：**LithoDreamer**、**ILT（逆光刻技術）**、佈局熱點可解釋 GAT（記憶體較影像法省 5–12×）、e-Beam 複審 SEMVision H20（3× 速度，導入 2nm/GAA）。
- 情境圖：曝光機 / 旋塗顯影 track（M-EQ-01）。

### 6.2 蝕刻製程（Etch）

- 品牌：TEL、SAMCO。
- AI 對標：TSMC 智慧製造 RNN＋聯邦學習（時序 FDC 感測資料，良率影響預測 ~92%、逃逸率 -15%）、數字孿生腔體狀態模擬。
- 情境圖：電漿蝕刻腔體（M-EQ-02）。

### 6.3 化學氣相沉積（CVD）

- 品牌：KE、MATSUSHITA。
- AI 對標：DeepOHeat-v1 熱模擬代理（DeepONet＋KAN，MAPE 0.035%、訓練 -62×、記憶體 -31×）、ThermEDGe/IREDGe 熱-IR 聯合（平均 IR 誤差 0.053mV）。
- 情境圖：CVD 反應爐管（M-EQ-03）。

### 6.4 烘烤製程（Bake）

- 品牌：KE、TAZMO。
- AI 對標：TTSV-HMO 2.5D 電熱協同（溫度 MAE 0.35%、阻抗 3.97%）、熱曲線數字孿生。
- 情境圖：熱板烘烤設備（M-EQ-04）。

### 6.5 離子植入（Ion Implant）

- 品牌：ULVAC、NISSIN。
- AI 對標：電遷移 BPINN-EM-Post（貝氏 PINN，不確定性量化、壽命分佈）、Dey et al. 10 層 NN（MTTF 預測）。
- 情境圖：離子植入機束線（M-EQ-05）。

### 6.6 CMP 研磨

- 品牌：EBARA、ACCRETECH。
- AI 對標：靜態 IR Drop MaxViT/U-Net（MAE<15×10⁻⁵V，較 NGSPICE 快 10–30×）、ICCAD'23 冠軍流 ConvNeXtV2-Nano＋UPerNet（MAE 0.075mV）——用於研磨均勻性與平坦度相關之電性/物理仿真代理。
- 情境圖：CMP 研磨平台（M-EQ-06）。

### 6.7 晶圓水洗（Clean）

- 品牌：DNS、TEL。
- AI 對標：TSMC 智慧製造 RNN＋聯邦學習（FDC 時序異常偵測）、動態 IR Drop PDNNet（GNN＋CNN，NMAE 改善 39.3%、545× 加速）作為製程電性關聯分析參考。
- 情境圖：晶圓清洗槽 / 旋乾機（M-EQ-07）。

### 6.8 晶圓檢測（Test & Inspection）

- 品牌：ADVANTEST、LASERTECHNIK。
- AI 對標（本段為 AI 重點，列 8 項）：
  - 晶圓圖缺陷分類 G2LGAN＋CNN（Acc 98.39%、F1 93.01%）
  - CNN-ESN（ResNet34＋ESN，含雜訊 87.30%）
  - SEM 缺陷分類 IBM ASMC（DINOv2 半監督，每類 <15 張仍 >90%）
  - 良率預測 PDF Exensio（XGBoost＋PCA）
  - KGD/離群偵測（GPR＋共形預測，Vmin ~90% 覆蓋）
  - ATPG：InF-ATPG（回溯 -55.06%）、Synopsys TSO.ai（圖樣 -20~25%）、BIST LITE（ATPG 圖樣 -31%）
  - 測試時間：GPU 即時適應性測試（-25%）
  - 雙路徑時空模型 DATE'25（3D SW-MSA Transformer 動態 IR 熱點）
- 情境圖：探針測試機 / SEM 檢測（M-EQ-08）。

### 6.9 掩模版製程（Mask）

- 品牌：NUFLARE、JEOL。
- AI 對標：**ILT 逆光刻**、LithoDreamer（掩模優化）、e-Beam 複審 SEMVision H20。
- 情境圖：電子束描繪機 / 掩模版（M-EQ-09）。

---

## 7. AI 智慧製造頁規格

### 7.1 Hero

H1「AI，是每台設備的標準配備」+ 抽象神經網路 × 晶圓意象（M-AI-01）。

### 7.2 四大核心架構

四張並列卡片（icon + 說明）：

1. **數字孿生 Digital Twin**：設備腔體 / 產線的即時虛擬映射，支援預測性維護與虛實校正。
2. **物理仿真 Physics-informed Simulation**：DeepONet / PINN 類代理模型，以物理殘差訓練，免大量模擬資料即可推論熱、IR、EM 行為。
3. **LithoDreamer**：生成式黃光製程模型，支援曝光條件探索與製程窗優化。
4. **ILT 逆光刻技術**：以逆向設計生成掩模圖形，搭配 GPU 加速收斂，對接先進節點 OPC 需求。

### 7.3 AI 對標基準總表

將需求所列之 21 項代表模型彙整為一張可篩選 Data Table：

| 欄位 | 說明 |
| --- | --- |
| 領域 | 21 項所屬領域（晶圓圖缺陷分類 / SEM 缺陷分類 / 良率 / 熱模擬 / IR Drop / 電遷移 / ATPG / BIST / KGD / 測試時間 / 佈局熱點 / e-Beam 複審） |
| 代表模型（年份） | 含 2024–2026 年份標註 |
| 核心架構 | GAN/CNN、ViT、XGBoost、RNN＋聯邦學習、DeepONet＋KAN、GNN、Transformer、PINN 等 |
| 輸入數據特徵 | 晶圓圖、SEM 影像、FDC 時序、功耗圖、PDN 圖、網表超圖等 |
| 輸出／評估指標 | Acc / F1 / MAPE / MAE / NMAE / 加速比等 |
| 關鍵量化結果 | 完整保留需求表之量化數據 |

表格支援：依領域篩選、依年份排序、關鍵字搜尋。表格下方註記「資料來源：各公開論文 / 廠商發表（2024–2026）」。

### 7.4 AI 導入流程

四步驟：資料盤點 → 模型選型（對標上表）→ 與設備 FDC/SECs-GEM 介接 → 上線持續學習。

### 7.5 CTA

「預約 AI × 設備健檢評估」mailto 按鈕。

---

## 8. 服務項目頁規格

四大服務各一區塊（左右交錯版型）：

1. **設備採購**：日系原廠管道、新機 / 中古機評估、驗機報告。（圖 M-SVC-01）
2. **拆裝機及運送**：無塵室級拆機、防震包裝、國際運送與保險、定位裝機。（圖 M-SVC-02）
3. **先進製程技術導入**：製程 recipe 移轉、良率爬坡支援、AI 模型導入。（圖 M-SVC-03）
4. **人才培訓**：設備操作 / 維護認證課程、AI 智慧製造工作坊、企業內訓。（圖 M-SVC-04）

每區塊含「服務流程 4–6 步驟」。

---

## 9. 聯絡我們頁規格

- 左欄：聯絡資訊卡——公司中英文名、地址（香港九龍佐敦佐敦道5號至秀商業大廈10樓）、手機 +86-136-3266-5441（tel 連結）、信箱 Masuhiro@bettertechgroup.com（mailto 連結）；不顯示聯絡人姓名。
- 右欄：詢價表單——姓名 / 公司 / Email / 需求類別（下拉：設備採購 / 拆裝機運送 / 技術導入 / 人才培訓 / AI 應用）/ 訊息。送出以 `mailto:` 或後端表單端點處理（一期採 mailto，二期接 API）。
- 底部：佐敦據點地圖意象（M-CONTACT-01）+ 交通說明（港鐵佐敦站）。

---

## 10. 非功能性規格

| 項目 | 規格 |
| --- | --- |
| 響應式斷點 | 1280 / 1024 / 768 / 375 |
| SEO | 每頁獨立 title/description、Open Graph 圖（M-OG-01）、語意化 HTML、JSON-LD Organization |
| 效能 | LCP < 2.5s；圖片全站 WebP/AVIF + lazy loading；Hero 影片 ≤ 8MB 或改用動態圖 |
| 無障礙 | WCAG 2.1 AA：對比、焦點可見、aria-label、表格 caption |
| 瀏覽器 | Chrome / Edge / Safari / Firefox 最近兩版，iOS Safari、Android Chrome |
| 建議技術棧 | Next.js（SSG）+ Tailwind CSS + Framer Motion（細膩微動畫）；或純靜態 HTML/CSS 依維運資源決定 |
| 多語 | 一期繁中，架構預留 i18n（英文 / 簡中） |

## 11. 動效規範（節制原則）

- 僅三種動效：淡入上移（區塊進場，0.5s ease-out）、卡片 hover 微放大、虹彩漸層邊框過渡。
- 不使用視差滾動與全螢幕轉場，保持專業穩重。
- `prefers-reduced-motion` 時關閉所有動畫。

---

## 12. 交付物清單

1. 本設計規格書（`DESIGN_SPEC.md`）
2. 各頁面圖片 / 影片生成提示詞（`MEDIA_PROMPTS.md`，編號 M-XXX 對應本文件引用）
3. 品牌素材：`logo.png`（已具備，需去背版與反白版供深色底使用）
