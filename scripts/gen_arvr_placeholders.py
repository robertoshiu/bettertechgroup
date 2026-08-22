"""產生 AR/VR 智慧眼鏡應用頁的佔位媒體圖（public/media/m-arvr-*.webp）。

繪製邏輯與 gen_placeholders.py 一致（刻意複製而非 import，避免匯入時
重新產生全站佔位圖而覆蓋既有實拍生成圖）。
之後依 MEDIA_PROMPTS.md 生成的 AI 圖，直接以同名檔覆蓋即可替換。
"""
import os

from PIL import Image, ImageDraw

OUT = "public/media"
os.makedirs(OUT, exist_ok=True)

INK = (10, 14, 23)
MUTED = (156, 163, 175)
RAINBOW = [(245, 158, 11), (239, 68, 68), (139, 92, 246), (59, 130, 246), (16, 185, 129)]

# (檔名, 寬, 高, 標籤)
IMAGES = [
    ("m-arvr-01", 2100, 900, "ARVR HERO / smart glasses"),
    ("m-arvr-02", 1200, 900, "ARVR / remote assist"),
    ("m-arvr-03", 1200, 900, "ARVR / vr training"),
    ("m-arvr-04", 1200, 900, "ARVR / ar inspection"),
    ("m-arvr-05", 1200, 900, "ARVR / digital twin overlay"),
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
print("arvr placeholders done")
