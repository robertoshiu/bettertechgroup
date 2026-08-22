"""將 logo.png 轉為網站圖示（favicon.ico / icon.png / apple-icon.png）
與品牌圖檔（public/brand/logo-192.png、logo-512.png）。

新版 logo.png 為白底方形字標，先裁去近白邊界（門檻 245）再補 4% 白邊、
補成正方形，讓各尺寸輸出構圖一致且不被裁切；白底不需透明去背。
"""
import os

from PIL import Image

SRC = "logo.png"
WHITE = (255, 255, 255)
TRIM_THRESHOLD = 245  # 灰階 ≥ 此值視為白邊
PAD_RATIO = 0.04  # 裁切後補回的留白比例


def trimmed_square(path: str) -> Image.Image:
    """裁去近白邊界，補 4% 白邊後以白底補成正方形。"""
    img = Image.open(path).convert("RGB")
    mask = img.convert("L").point(lambda v: 0 if v >= TRIM_THRESHOLD else 255)
    box = mask.getbbox()
    if box:
        img = img.crop(box)
    side = max(img.size) + round(max(img.size) * PAD_RATIO) * 2
    square = Image.new("RGB", (side, side), WHITE)
    square.paste(img, ((side - img.width) // 2, (side - img.height) // 2))
    return square


logo = trimmed_square(SRC)

outputs = []

# favicon.ico：16/32/48/64 px 多尺寸
# 需存成 RGBA，Next.js 的 ICO 解碼器只吃 RGBA 的內嵌 PNG（RGB 會導致 build 失敗）
favicon_path = "app/favicon.ico"
logo.convert("RGBA").save(
    favicon_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)]
)
outputs.append(favicon_path)

# icon.png：192×192
icon_path = "app/icon.png"
logo.resize((192, 192), Image.LANCZOS).save(icon_path, format="PNG", optimize=True)
outputs.append(icon_path)

# apple-icon.png：180×180，白底再留 8% 邊（iOS 圖示不裁圓角、需要呼吸空間）
apple_size = 180
pad = round(apple_size * 0.08)
inner = apple_size - pad * 2
apple = Image.new("RGB", (apple_size, apple_size), WHITE)
apple.paste(logo.resize((inner, inner), Image.LANCZOS), (pad, pad))
apple_path = "app/apple-icon.png"
apple.save(apple_path, format="PNG", optimize=True)
outputs.append(apple_path)

# public/brand：導覽列與頁尾用的品牌圖檔
for size in (192, 512):
    brand_path = f"public/brand/logo-{size}.png"
    logo.resize((size, size), Image.LANCZOS).save(
        brand_path, format="PNG", optimize=True
    )
    outputs.append(brand_path)

for path in outputs:
    print(f"{path} {os.path.getsize(path)} bytes")
