"""產生全站佔位媒體圖（public/media/*.webp）。

之後依 MEDIA_PROMPTS.md 生成的 AI 圖，直接以同名檔覆蓋即可替換。
"""
import math
import os

from PIL import Image, ImageDraw

OUT = "public/media"
os.makedirs(OUT, exist_ok=True)

INK = (10, 14, 23)
MUTED = (156, 163, 175)
RAINBOW = [(245, 158, 11), (239, 68, 68), (139, 92, 246), (59, 130, 246), (16, 185, 129)]

# (檔名, 寬, 高, 標籤)
IMAGES = [
    ("m-home-01", 2100, 900, "HOME HERO / wafer hero"),
    ("m-eq-00", 2100, 900, "EQUIPMENT HERO / fab panorama"),
    ("m-eq-01", 1600, 900, "01 LITHOGRAPHY"),
    ("m-eq-02", 1600, 900, "02 ETCH"),
    ("m-eq-03", 1600, 900, "03 CVD"),
    ("m-eq-04", 1600, 900, "04 BAKE"),
    ("m-eq-05", 1600, 900, "05 ION IMPLANT"),
    ("m-eq-06", 1600, 900, "06 CMP"),
    ("m-eq-07", 1600, 900, "07 CLEAN"),
    ("m-eq-08", 1600, 900, "08 TEST & INSPECTION"),
    ("m-eq-09", 1600, 900, "09 MASK"),
    ("m-about-01", 1600, 900, "ABOUT / cleanroom"),
    ("m-about-02", 900, 1200, "ABOUT / owner portrait"),
    ("m-about-03", 1200, 900, "ABOUT / Jordan map"),
    ("m-ai-01", 2100, 900, "AI HERO / neural wafer"),
    ("m-ai-02", 1200, 900, "AI / digital twin"),
    ("m-ai-03", 1200, 900, "AI / physics simulation"),
    ("m-ai-04", 1200, 900, "AI / LithoDreamer & ILT"),
    ("m-svc-01", 1600, 900, "SERVICE / procurement"),
    ("m-svc-02", 1600, 900, "SERVICE / rigging & shipping"),
    ("m-svc-03", 1600, 900, "SERVICE / tech transfer"),
    ("m-svc-04", 1600, 900, "SERVICE / training"),
    ("m-contact-01", 1600, 900, "CONTACT / Jordan Kowloon"),
    ("m-og-01", 1200, 630, "OG SHARE IMAGE"),
    ("m-tex-01", 512, 512, "TEXTURE"),
]


def make(name: str, w: int, h: int, label: str) -> None:
    img = Image.new("RGB", (w, h), INK)
    d = ImageDraw.Draw(img)
    # 細網格
    step = 48
    for x in range(0, w, step):
        d.line([(x, 0), (x, h)], fill=(18, 26, 40))
    for y in range(0, h, step):
        d.line([(0, y), (w, y)], fill=(18, 26, 40))
    # 右側虹彩圓弧（晶圓意象）
    cx, cy = int(w * 0.78), h // 2
    r = int(h * 0.42)
    for i in range(5):
        col = RAINBOW[i % len(RAINBOW)]
        rr = r - i * 10
        bbox = [cx - rr, cy - rr, cx + rr, cy + rr]
        d.arc(bbox, start=-60, end=60, fill=col, width=3)
    # 底部虹彩細線
    seg_w = w / len(RAINBOW)
    for i, col in enumerate(RAINBOW):
        d.rectangle([int(i * seg_w), h - 6, int((i + 1) * seg_w), h], fill=col)
    # 標籤
    d.text((w // 12, h // 2), label, fill=MUTED)
    img.save(os.path.join(OUT, f"{name}.webp"), "WEBP", quality=82)
    print(f"{name}.webp {w}x{h}")


for name, w, h, label in IMAGES:
    make(name, w, h, label)
print("placeholders done")
