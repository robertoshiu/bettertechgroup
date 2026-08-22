# 倍特爾科技集團網站 — 圖片 / 影片生成提示詞

- 文件版本：v1.0（對應 `DESIGN_SPEC.md` v1.0）
- 編號規則：`M-頁面-序號` 為靜態圖片，`V-頁面-序號` 為影片。
- 適用工具：
  - 圖片：Midjourney v6+/niji、SDXL、Flux、DALL·E 3（提示詞以英文撰寫，通用）
  - 影片：Runway Gen-3、Kling、Sora、Pika
- 全站統一風格基底（每則提示詞末尾請加上）：

```
STYLE SUFFIX（圖片通用）:
professional semiconductor industry photography, dark navy-black environment (#0A0E17), subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, minimalist composition with generous negative space, high-end corporate editorial style, ultra sharp, photorealistic, 8k

NEGATIVE PROMPT（SDXL/Flux 適用）:
cartoon, illustration, text, watermark, logo, people faces close-up, cluttered background, oversaturated, lens flare overload, low quality, blurry
```

- 品牌原則：深色科技底 + 晶圓虹彩點綴；避免滿版彩虹；畫面保持簡約。
- 尺寸規範：Hero 圖 21:9 或 16:9（≥2560px 寬）、卡片圖 4:3（≥1200px）、人像 3:4、OG 圖 1200×630。輸出後轉 WebP/AVIF。
- 注意：所有提示詞產生之圖片不得包含任何原廠商標（NIKON、CANON 等品牌牆一律以純文字呈現）。
- AR/VR 智慧眼鏡素材提示詞另見 MEDIA_PROMPTS_ARVR.md。

---

## 1. 首頁（Home）

### M-HOME-01 — 首頁 Hero 主視覺（21:9）

```
A pristine silicon wafer floating at a slight angle in a dark high-tech cleanroom void, its surface showing a full rainbow diffraction grating of microchip dies, thin iridescent rim light tracing the wafer edge, faint cyan grid lines fading into the deep navy-black background, dramatic side lighting, minimalist composition with the wafer placed on the right third of the frame, large negative space on the left for headline text, professional semiconductor industry photography, dark navy-black environment, subtle rainbow wafer iridescence accent lighting, cleanroom aesthetic, ultra sharp, photorealistic, 8k --ar 21:9
```

### M-HOME-02 ~ M-HOME-10 — 九大製程卡片縮圖（4:3）

首頁九宮格卡片直接重用各設備子頁主圖 `M-EQ-01` ~ `M-EQ-09`，裁切為 4:3 即可，不需另行生成。

### V-HOME-01 — 首頁 Hero 背景影片（可選，8 秒循環，21:9）

```
Slow cinematic dolly shot orbiting a rainbow-iridescent silicon wafer rotating gently in a dark cleanroom, microscopic grid of dies shimmering with spectral colors as the light sweeps across, fine cyan particles drifting in the background, extremely slow and stable motion, seamless loop, no text, dark navy-black tone, photorealistic, 8 seconds, 21:9
```

---

## 2. 關於我們（About）

### M-ABOUT-01 — 公司 / 無塵室意象（16:9）

```
Wide interior view of a modern semiconductor cleanroom corridor, engineers in white bunny suits walking in the distance seen from behind, rows of equipment bays with soft cyan indicator lights, polished reflective floor, dark ceiling with subtle rainbow light strip, minimalist and quiet atmosphere, professional editorial photography, photorealistic, 8k --ar 16:9
```

### M-ABOUT-02 — 負責人形象示意（3:4）

```
Professional corporate portrait of a confident Asian male executive in his 40s wearing a dark navy suit without tie, standing in a dim high-tech office with a softly glowing silicon wafer displayed on a pedestal behind him, shallow depth of field, warm key light on face, dark background with faint iridescent accent, editorial business portrait style, photorealistic, 8k --ar 3:4
```

（備註：正式上線建議替換為 Kerwin 本人實拍照片，AI 圖僅作版型示意。）

### M-ABOUT-03 — 佐敦據點抽象地圖（4:3）

```
Minimalist dark-mode abstract map of the Jordan district in Kowloon Hong Kong, thin light-grey street lines on deep navy background, one glowing cyan location pin with a soft rainbow halo near Jordan Road, subtle elevation shadows, flat vector-cartography style, no text labels, clean and elegant --ar 4:3
```

---

## 3. 製程設備（Equipment）

### M-EQ-00 — 設備總覽頁 Hero（21:9）

```
Panoramic view of a semiconductor fab cleanroom hall at night, endless rows of process equipment with amber and cyan status lights, overhead wafer transport robots on ceiling rails, a single rainbow-iridescent wafer glow reflected on the dark floor in the foreground, deep perspective, cinematic, minimalist, photorealistic, 8k --ar 21:9
```

### M-EQ-01 — 黃光製程：曝光機 / 旋塗顯影（16:9）

```
A photolithography scanner machine in a dark cleanroom, large precision optical column with a softly glowing lens assembly, a silicon wafer on the stage illuminated by deep violet-blue exposure light, rainbow diffraction reflections on surrounding metal surfaces, no brand markings, close-up three-quarter angle, professional semiconductor equipment photography, photorealistic, 8k --ar 16:9
```

### M-EQ-02 — 蝕刻製程：電漿蝕刻腔體（16:9）

```
Interior view of a plasma etch chamber glowing with violet-blue plasma over a silicon wafer, RF electrodes and chamber walls in dark brushed metal, faint cyan sensor lights, dramatic glow reflections, shallow depth of field, dark cleanroom background, no brand markings, photorealistic, 8k --ar 16:9
```

### M-EQ-03 — 化學氣相沉積：CVD 爐管（16:9）

```
A horizontal CVD furnace tube system in a dark cleanroom, long quartz tube glowing softly amber from internal heat, wafer boat partially inserted, gas delivery lines and valves in brushed steel, faint rainbow reflections on the quartz surface, minimalist composition, no brand markings, photorealistic, 8k --ar 16:9
```

### M-EQ-04 — 烘烤製程：熱板烘烤設備（16:9）

```
Close-up of a semiconductor bake hotplate module, a silicon wafer resting on a precision heated plate with subtle warm amber glow at the edges, clean brushed-aluminum enclosure with dark panels, soft cyan display glow in the dark background, minimalist, no brand markings, photorealistic, 8k --ar 16:9
```

### M-EQ-05 — 離子植入：束線（16:9）

```
An ion implantation beamline tunnel in a dark industrial cleanroom, long cylindrical beam guide with faint blue-violet beam glow at the aperture, magnetic analyzer housings in dark steel, a wafer end-station softly lit in cyan at the far end, strong one-point perspective, no brand markings, photorealistic, 8k --ar 16:9
```

### M-EQ-06 — CMP 研磨：研磨平台（16:9）

```
Close-up of a CMP chemical mechanical polishing platen in motion, a rotating polishing pad with a wafer carrier pressing down, thin film of slurry reflecting subtle rainbow sheen, dark machine enclosure with cyan status lights, shallow depth of field, no brand markings, photorealistic, 8k --ar 16:9
```

### M-EQ-07 — 晶圓水洗：清洗槽（16:9）

```
A wafer wet cleaning station in a dark cleanroom, a cassette of silicon wafers being lifted from a clear rinse tank, ultra-clean water surface with light caustics and faint rainbow reflections, stainless steel and white PTFE surfaces, mist-free crisp air, cyan indicator glow, minimalist, no brand markings, photorealistic, 8k --ar 16:9
```

### M-EQ-08 — 晶圓檢測：探針測試 / SEM（16:9）

```
A wafer prober test station in a dark lab, a ring of microscopic probe needles touching down on a rainbow-iridescent wafer under a microscope objective, extreme macro detail on the needle tips, dark background with soft cyan and violet glows, no brand markings, photorealistic, 8k --ar 16:9
```

### M-EQ-09 — 掩模版：電子束描寫 / 掩模（16:9）

```
A photomask blank on a precision stage inside a dark e-beam lithography tool, the square glass mask showing fine circuit patterns with subtle rainbow edge diffraction, focused electron column glowing faint violet above, dark metallic chamber, shallow depth of field, no brand markings, photorealistic, 8k --ar 16:9
```

### V-EQ-01 — 設備總覽頁背景短片（可選，6 秒循環）

```
Slow tracking shot moving along a row of semiconductor process equipment in a dark cleanroom, status LEDs blinking in cyan and amber, an overhead robot carrier glides past carrying a rainbow-iridescent wafer, extremely smooth stabilized motion, seamless loop, no text, photorealistic, 6 seconds, 21:9
```

---

## 4. AI 智慧製造（AI Solutions）

### M-AI-01 — AI 頁 Hero（21:9）

```
Abstract visualization of artificial intelligence meeting semiconductor manufacturing: a dark silicon wafer on the left dissolving into a flowing neural network mesh of cyan and violet nodes and lines on the right, subtle rainbow gradient accents along the data streams, deep navy-black background, elegant and minimal, high-end tech editorial illustration style, no text --ar 21:9
```

### M-AI-02 — 數字孿生卡片圖（4:3）

```
A semiconductor etch chamber rendered as a translucent holographic digital twin above the real machine, wireframe overlay in cyan with data callouts floating around it, dark cleanroom background, clean minimal sci-fi visualization, photorealistic render, no text --ar 4:3
```

### M-AI-03 — 物理仿真卡片圖（4:3）

```
A thermal simulation heatmap of a microchip die, smooth gradient from deep blue to warm amber showing temperature distribution, fine grid lines and contour curves, floating above a dark engineer's desk surface, scientific visualization style, minimal and elegant, no text --ar 4:3
```

### M-AI-04 — LithoDreamer / ILT 卡片圖（4:3）

```
Abstract inverse lithography concept: a curvy optimized mask pattern in glowing cyan transforming into a sharp rectangular circuit pattern on a wafer, split composition showing before and after, dark navy background with faint rainbow diffraction, minimal generative-design aesthetic, no text --ar 4:3
```

### V-AI-01 — AI 頁背景短片（可選，8 秒循環）

```
Slow motion of a dark silicon wafer with rainbow iridescence while a lattice of glowing cyan neural network lines pulses and flows across its surface like scanning waves, gentle and hypnotic, seamless loop, deep navy-black tone, no text, photorealistic render, 8 seconds, 21:9
```

---

## 5. 服務項目（Services）

### M-SVC-01 — 設備採購（16:9）

```
A clean warehouse inspection scene: a semiconductor process tool covered in anti-static wrap being examined by an engineer in cleanroom attire holding a tablet checklist, soft daylight mixed with cyan inspection lamp, dark tidy industrial space, minimalist editorial photography, photorealistic, 8k --ar 16:9
```

### M-SVC-02 — 拆裝機及運送（16:9）

```
Professional rigging team moving a large semiconductor equipment crate in a cleanroom airlock, the tool secured on an air-ride pallet with shock-absorbing packaging, workers in cleanroom suits guiding it carefully, dark industrial setting with soft cyan safety lights, cinematic documentary style, photorealistic, 8k --ar 16:9
```

已產出實圖並換回 `/media/m-svc-02.webp`。

### M-SVC-03 — 先進製程技術導入（16:9）

```
Two engineers in cleanroom suits reviewing process recipe charts on a large wall-mounted monitor beside a lithography track tool, the screen showing abstract wafer maps and yield curves in cyan and green, dark cleanroom ambiance with rainbow wafer reflections, over-the-shoulder angle, no readable text on screen, photorealistic, 8k --ar 16:9
```

已產出實圖並換回 `/media/m-svc-03.webp`。

### M-SVC-04 — 人才培訓（16:9）

```
A small group of trainees in cleanroom suits gathered around an open semiconductor equipment module during a hands-on training session, an instructor pointing at internal components, tablets in hand, dark training bay with focused warm task lighting and cyan accents, documentary editorial style, photorealistic, 8k --ar 16:9
```

已產出實圖並換回 `/media/m-svc-04.webp`。

---

## 6. 聯絡我們（Contact）

### M-CONTACT-01 — 佐敦據點地圖 / 城市意象（16:9）

```
Evening cityscape of Jordan district Kowloon Hong Kong with dense neon-lit commercial buildings seen from a high floor, deep blue twilight sky, office windows glowing warm amber and cyan, slight aerial haze, cinematic minimal composition with calm negative space at top, photorealistic, 8k --ar 16:9
```

已產出實圖並換回 `/media/m-contact-01.webp`。

---

## 7. 全域素材

### M-OG-01 — Open Graph 分享圖（1200×630）

```
Dark navy-black banner composition, a rainbow-iridescent silicon wafer circle placed on the right side, subtle fine grid texture fading across the background, generous empty dark space on the left for title text overlay, minimal premium tech branding style, photorealistic render, no text embedded in image --ar 1200:630
```

（上線前於左側以排版工具加上「倍特爾科技集團 BETTER」字樣與 logo.png。）

目前由 `scripts/gen_og.py` 以 logo.png + 品牌字型排版產生，待實拍底圖生成後可改為底圖疊字。

### M-TEX-01 — 全域背景紋理（可平鋪）

```
Seamless subtle texture of a silicon wafer die grid, extremely low contrast dark navy lines on near-black background, uniform repeating microchip pattern, tileable, minimal, no rainbow colors, flat, no text
```

### V-LOADING-01 — 頁面轉場 / 載入動畫（可選，2 秒）

```
A thin ring of rainbow-iridescent light drawing itself into a circle like a wafer outline on a pure dark background, then settling into a steady soft glow, elegant minimal motion graphics, seamless, 2 seconds, 1:1
```

---

## 8. 生成與驗收檢核

- 每張圖至少生成 4 組候選，挑選：構圖留白正確、無商標文字、虹彩面積 ≤15%。
- Hero 圖需於左側（首頁）或上方保留暗色留白供文字疊加；必要時以 CSS 疊加 `linear-gradient(90deg, #0A0E17 20%, transparent 60%)` 壓暗。
- 影片一律輸出兩版：原片（備用）與壓縮版（H.265/WebM，≤8MB，無聲、`muted loop playsinline`）。
- 所有產出圖片轉 WebP（品質 82）+ 提供 2x 解析度；檔名對應編號（如 `m-eq-01.webp`）。
- 肖像（M-ABOUT-02）上線前優先替換為實拍素材。
