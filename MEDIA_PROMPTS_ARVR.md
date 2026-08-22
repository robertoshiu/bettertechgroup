# 倍特爾科技集團網站 — AR/VR 智慧眼鏡素材生成提示詞

- 文件版本：v1.0（延伸 `MEDIA_PROMPTS.md` v1.0，對應 `DESIGN_SPEC.md` v1.0）
- 適用頁面：`components/pages/ArVrPage.tsx`（繁中 `/arvr/`，另有 `zh-cn` / `ja` / `en` 三語系共用同一組素材）
- 編號規則沿用母文件：`M-ARVR-序號` 為靜態圖片，`V-ARVR-序號` 為影片。
- 適用工具：
  - 圖片：Midjourney v6+、SDXL、Flux、DALL·E 3
  - 影片：Runway Gen-3、Kling、Sora、Pika
- 風格基底原樣沿用 `MEDIA_PROMPTS.md`，本文件所有圖片提示詞末尾均已附上同一段 STYLE SUFFIX：

```
STYLE SUFFIX（圖片通用）:
professional semiconductor industry photography, dark navy-black environment (#0A0E17), subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, minimalist composition with generous negative space, high-end corporate editorial style, ultra sharp, photorealistic, 8k

NEGATIVE PROMPT（SDXL/Flux 適用）:
cartoon, illustration, text, watermark, logo, people faces close-up, cluttered background, oversaturated, lens flare overload, low quality, blurry
```

- 尺寸規範：Hero 圖 21:9（≥2560px 寬）、應用情境卡片圖 4:3（≥1200px 寬）。輸出後轉 WebP。
- AR/VR 專屬禁則（加在 NEGATIVE PROMPT 之後）：智慧眼鏡與頭戴裝置不得出現任何可辨識廠牌外型或商標；全息 UI 面板一律以抽象圖形／示意刻度呈現，不得出現可讀文字。
- 置換 SOP：生成圖存為 `images/M-ARVR-0X.png`，於專案根目錄執行 `python scripts/convert_images.py`，即以品質 82 覆蓋 `public/media/m-arvr-0X.webp` 現有佔位圖；頁面路徑不需更動。

---

## 1. 圖片生成提示詞

### M-ARVR-01 — AR/VR 頁 Hero 主視覺（21:9）

```
A semiconductor engineer in a white cleanroom bunny suit stands in profile at the far right of a long dark fab corridor, wearing slim frameless AR smart glasses, translucent cyan holographic panels and thin wireframe callouts floating in the air ahead of the lenses, faint rainbow wafer iridescence grazing the equipment bays behind, deep one-point perspective vanishing into darkness, generous unlit space on the left for headline text, no readable text in the holograms, professional semiconductor industry photography, dark navy-black environment (#0A0E17), subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, minimalist composition with generous negative space, high-end corporate editorial style, ultra sharp, photorealistic, 8k --ar 21:9
```

用途：AR/VR 頁 Hero 背景（頁面上方另疊 `bg-ink/80` 壓暗，左側須留暗色空間給標題）；檔名 `M-ARVR-01.png` → 置換 `public/media/m-arvr-01.webp`（品質 82 WebP，≥2560px 寬）。

### M-ARVR-02 — AR 遠端維修支援（4:3）

```
First-person point-of-view through AR smart glasses of a gloved technician's hands opening a semiconductor process chamber, the interior lit by a faint violet glow, a remote expert's live annotations hovering over the scene as glowing cyan hand-drawn circles, arrows and one highlighted bolt pattern, a small floating video-call tile at the upper right corner, slight lens vignette and depth blur at the frame edges, no readable text, professional semiconductor industry photography, dark navy-black environment (#0A0E17), subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, minimalist composition with generous negative space, high-end corporate editorial style, ultra sharp, photorealistic, 8k --ar 4:3
```

用途：四大應用情境卡片第 1 張「AR 遠端維修支援」；檔名 `M-ARVR-02.png` → 置換 `public/media/m-arvr-02.webp`（品質 82 WebP，≥1200px 寬）。

### M-ARVR-03 — VR 無塵室擬真訓練（4:3）

```
A young trainee wearing a matte-black VR headset and holding two controllers stands in a dark empty training bay, reaching toward a life-size virtual semiconductor wet bench rendered as a ghosted cyan wireframe hologram with translucent panels and glowing interaction hotspots, faint rainbow iridescence on a virtual wafer cassette, soft rim light thrown onto the trainee by the hologram, dark floor reflections, three-quarter side angle, no readable text on any panel, professional semiconductor industry photography, dark navy-black environment (#0A0E17), subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, minimalist composition with generous negative space, high-end corporate editorial style, ultra sharp, photorealistic, 8k --ar 4:3
```

用途：四大應用情境卡片第 2 張「VR 無塵室擬真訓練」；檔名 `M-ARVR-03.png` → 置換 `public/media/m-arvr-03.webp`（品質 82 WebP，≥1200px 寬）。

### M-ARVR-04 — AR 巡檢與 SOP 導引（4:3）

```
A cleanroom technician in a white bunny suit and slim AR glasses stands beside a tall process tool, a vertical holographic checklist panel floating at his right shoulder showing a column of glowing cyan checkmark rows with two items still pending, a thin circular progress ring beside it, and a highlighted inspection-point marker pinned onto a valve on the machine, over-the-shoulder three-quarter angle, dark cleanroom aisle receding behind, placeholder glyphs only, no readable text, professional semiconductor industry photography, dark navy-black environment (#0A0E17), subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, minimalist composition with generous negative space, high-end corporate editorial style, ultra sharp, photorealistic, 8k --ar 4:3
```

用途：四大應用情境卡片第 3 張「AR 巡檢與 SOP 導引」；檔名 `M-ARVR-04.png` → 置換 `public/media/m-arvr-04.webp`（品質 82 WebP，≥1200px 寬）。

### M-ARVR-05 — 數位孿生 AR 可視化（4:3）

```
A real semiconductor etch tool photographed head-on in a dark cleanroom, with a translucent digital-twin overlay hovering above it, a floating thermal heat-map of the chamber shading from deep blue to warm amber, three slim glass parameter panels showing abstract gauges and sparkline curves plus one pulsing amber anomaly dot, thin cyan leader lines anchoring each panel to a point on the machine, faint rainbow reflection on the chamber lid, no readable text, professional semiconductor industry photography, dark navy-black environment (#0A0E17), subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, minimalist composition with generous negative space, high-end corporate editorial style, ultra sharp, photorealistic, 8k --ar 4:3
```

用途：四大應用情境卡片第 4 張「數位孿生 AR 可視化」；檔名 `M-ARVR-05.png` → 置換 `public/media/m-arvr-05.webp`（品質 82 WebP，≥1200px 寬）。

---

## 2. 影片生成提示詞

### V-ARVR-01 — AR/VR 頁 Hero 背景影片（可選，8 秒循環，21:9）

```
Slow cinematic dolly moving forward along a dark semiconductor fab aisle, rows of process tools passing on both sides with cyan and amber status LEDs, translucent AR HUD elements materializing over each tool as the camera approaches — thin wireframe bounding boxes, small floating gauge rings and leader lines that fade in and dissolve out — a faint rainbow wafer iridescence sweeping across a chamber lid mid-shot, fine dust-free air, extremely slow and stable motion, first and last frame identical for a seamless loop, no text, no people, deep navy-black tone, photorealistic, 8 seconds, 21:9
```

用途：AR/VR 頁 Hero 背景動態底層。規格：mp4 / H.264、無聲、8 秒無縫循環、≤8MB（`DESIGN_SPEC.md` §10「Hero 影片 ≤ 8MB」）、另存原片備用。
啟用方式：於 `components/pages/ArVrPage.tsx` Hero 的 `<Image>` 之後加入 `<HeroVideo src="/media/v-arvr-01.mp4" poster="/media/m-arvr-01.webp" />`（`import HeroVideo from "@/components/ui/HeroVideo";`），做法與 `HomePage.tsx`、`EquipmentPage.tsx` 一致；`prefers-reduced-motion` 時自動降級為 M-ARVR-01 靜態圖。

### V-ARVR-02 — 智慧眼鏡應用示範短片（可選，15–20 秒，16:9）

```
A four-beat product montage of AR/VR smart glasses in a semiconductor fab, all shots in a dark navy-black cleanroom with cyan holographic UI and subtle rainbow wafer iridescence, smooth cinematic camera moves and clean cross-dissolves between beats, no text, no readable UI labels, photorealistic, 16-20 seconds, 16:9.
Beat 1 (0:00-0:04): first-person view through AR glasses of gloved hands at an open process chamber while a remote expert's glowing cyan circle and arrow are drawn onto the scene in real time.
Beat 2 (0:04-0:09): slow arc around a trainee in a VR headset reaching into a life-size ghosted wireframe hologram of a cleanroom wet bench, controllers tracing an operation sequence.
Beat 3 (0:09-0:14): over-the-shoulder push-in on a technician in AR glasses as a floating checklist panel ticks off rows one by one beside a tall process tool.
Beat 4 (0:14-0:18): slow rise over a real etch tool as a translucent digital-twin heat-map and parameter panels bloom above it, one amber anomaly hotspot pulsing, then a gentle fade to black.
```

用途：AR/VR 頁應用情境區或 CTA 區選用之示範短片、業務簡報與社群素材。規格：mp4 / H.264、無聲、16:9、15–20 秒；若放上網站需壓至 ≤8MB 並以 `muted loop playsinline` 播放，原片另存備用。節奏備註：四段各 4–5 秒，轉場一律用 0.3s 交叉溶接，末段留 1 秒淡黑供接標語。

---

## 3. 驗收檢核

- 每張圖至少生成 4 組候選，挑選：構圖留白正確、無商標文字、虹彩面積 ≤15%。
- M-ARVR-01 須於左側保留暗色留白供 Hero 標題疊加；必要時以 CSS 疊加 `linear-gradient(90deg, #0A0E17 20%, transparent 60%)` 壓暗（頁面已有 `bg-ink/80`，避免二次過暗）。
- 全息 UI 一律無可讀文字；智慧眼鏡與 VR 頭戴裝置外型不得指向任何可辨識品牌。
- M-ARVR-02 ~ M-ARVR-05 必須為 4:3，與 `ArVrPage.tsx` 卡片 `aspect-[4/3]` 一致，避免裁切失焦。
- 影片一律輸出兩版：原片（備用）與壓縮版（H.264 mp4，≤8MB，無聲、`muted loop playsinline`）。
- 所有產出圖片轉 WebP（品質 82）+ 提供 2x 解析度；檔名對應編號（`m-arvr-01.webp` ~ `m-arvr-05.webp`）。
- 置換後以 `npm run build` 確認四語系 `/arvr/` 頁面圖片路徑正常，並檢查現有佔位圖（約 9–23KB）已被覆蓋。
