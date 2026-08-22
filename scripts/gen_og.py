"""產生 Open Graph 分享圖 public/media/m-og-01.webp（1200×630）。

版面：品牌底色 + 細網格（同 app/globals.css .bg-grid）、左側 logo.png、
右側中文品牌名 + 英文全名 + 標語，底部一道虹彩漸層線（同 Footer）。
中文字型取 scripts/fonts-src/ 的完整 Noto Sans TC（子集 woff2 缺字）。
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_icons import keyed_logo, resize_rgba, trimmed_square  # noqa: E402

W, H = 1200, 630
INK = "#0a0e17"  # app/globals.css --color-ink
BODY = "#f3f4f6"  # --color-body
MUTED = "#9ca3af"  # --color-muted
ACCENT = "#38bdf8"  # --color-accent
GRID = (56, 189, 248, 15)  # rgba(56,189,248,0.06)
WAFER = ["#f59e0b", "#ef4444", "#8b5cf6", "#3b82f6", "#10b981"]  # --wafer-gradient

FONT_BOLD = "scripts/fonts-src/NotoSansTC-Bold.otf"
FONT_REG = "scripts/fonts-src/NotoSansTC-Regular.otf"
OUT = "public/media/m-og-01.webp"

canvas = Image.new("RGB", (W, H), INK)

# 細網格紋理（48px，與 .bg-grid 同步）
grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(grid)
for x in range(0, W, 48):
    gd.line([(x, 0), (x, H)], fill=GRID)
for y in range(0, H, 48):
    gd.line([(0, y), (W, y)], fill=GRID)
canvas = Image.alpha_composite(canvas.convert("RGBA"), grid).convert("RGB")

# 左側 logo：字標含深藍字，需要淺色底才讀得清楚，故貼在白色圓角卡片上。
# 取去背後的 logo 再合成到卡片，四角才不會露出原圖的白色方底。
CARD = 300
RADIUS = 24
SS = 4  # 圓角遮罩超取樣，避免鋸齒
LOGO_PAD = round(CARD * 0.14)  # 卡片內留白
card = Image.new("RGB", (CARD, CARD), "#ffffff")
art = resize_rgba(trimmed_square(keyed_logo("logo.png")), CARD - LOGO_PAD * 2)
card.paste(art, (LOGO_PAD, LOGO_PAD), art)
mask = Image.new("L", (CARD * SS, CARD * SS), 0)
ImageDraw.Draw(mask).rounded_rectangle(
    [(0, 0), (CARD * SS - 1, CARD * SS - 1)], radius=RADIUS * SS, fill=255
)
canvas.paste(card, (96, (H - CARD) // 2), mask.resize((CARD, CARD), Image.LANCZOS))

# 右側文字：中文品牌名 / 英文全名 / 標語
draw = ImageDraw.Draw(canvas)
text_x = 456
name_zh = ImageFont.truetype(FONT_BOLD, 72)
name_en = ImageFont.truetype(FONT_REG, 28)
tagline = ImageFont.truetype(FONT_REG, 30)

draw.text((text_x, 246), "倍特爾科技", font=name_zh, fill=BODY, anchor="ls")
draw.text(
    (text_x, 300),
    "BETTER Science Technology",
    font=name_en,
    fill=ACCENT,
    anchor="ls",
)
# 標語同 content/site.ts site.tagline
draw.text((text_x, 372), "先進製程設備 × AI，一站到位", font=tagline, fill=MUTED, anchor="ls")

# 底部虹彩漸層線（4px，同 Footer 頂線）
bar = Image.new("RGB", (len(WAFER), 1))
bar.putdata([tuple(int(c[i : i + 2], 16) for i in (1, 3, 5)) for c in WAFER])
canvas.paste(bar.resize((W, 4), Image.BILINEAR), (0, H - 4))

canvas.save(OUT, "WEBP", quality=90)
print(f"{OUT} {canvas.size} {os.path.getsize(OUT) // 1024} KB")
