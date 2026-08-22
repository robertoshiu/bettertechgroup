"""將 images/xyl-logo.png 裁切近白邊界並縮放為頁尾 credit 用小型 logo。

xyl-logo.png 為 1024×1024 白底金色 XYL 字樣（含倒影與「顯藝科技」黑字）；
以「任一色版 < 245」為門檻找出內容邊界框，外擴約 2% 留白後裁切，
再以 LANCZOS 縮放到高度 288px（等比例縮放寬度），輸出至 public/brand/。
"""
import os

from PIL import Image, ImageChops

SRC = "images/xyl-logo.png"
DST = "public/brand/xyl-logo.png"
THRESHOLD = 245
TARGET_HEIGHT = 288

logo = Image.open(SRC).convert("RGB")

# 以「任一色版暗於門檻」建立內容遮罩，取邊界框
r, g, b = logo.split()
mask = ImageChops.lighter(
    ImageChops.lighter(r.point(lambda v: 255 if v < THRESHOLD else 0),
                        g.point(lambda v: 255 if v < THRESHOLD else 0)),
    b.point(lambda v: 255 if v < THRESHOLD else 0),
)
bbox = mask.getbbox()

# 外擴 2% 留白，並限制在圖片範圍內
bw, bh = bbox[2] - bbox[0], bbox[3] - bbox[1]
pad_x, pad_y = round(bw * 0.02), round(bh * 0.02)
x0 = max(0, bbox[0] - pad_x)
y0 = max(0, bbox[1] - pad_y)
x1 = min(logo.width, bbox[2] + pad_x)
y1 = min(logo.height, bbox[3] + pad_y)

trimmed = logo.crop((x0, y0, x1, y1))

target_width = round(trimmed.width * TARGET_HEIGHT / trimmed.height)
resized = trimmed.resize((target_width, TARGET_HEIGHT), Image.LANCZOS)

os.makedirs(os.path.dirname(DST), exist_ok=True)
resized.save(DST, format="PNG", optimize=True)

print(f"{DST} {resized.width}x{resized.height}px, {os.path.getsize(DST) / 1024:.1f}KB")
