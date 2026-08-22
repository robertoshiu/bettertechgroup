"""將 images/M-*.png 轉為 public/media/m-*.webp（品質 82，寬度超過 2100px 等比縮小，覆蓋佔位圖）。

尚無母檔的編號（m-about-02、m-arvr-02~05、m-tex-01）保留既有佔位圖不動；
m-og-01 由 scripts/gen_og.py 另外產生。
"""
import os

from PIL import Image

SRC = "images"
OUT = "public/media"
MAX_WIDTH = 2100

converted = []
for f in sorted(os.listdir(SRC)):
    name, ext = os.path.splitext(f)
    if ext.lower() != ".png" or not name.startswith("M-"):
        continue
    out_name = name.lower().replace("_", "-") + ".webp"
    img = Image.open(os.path.join(SRC, f)).convert("RGB")
    if img.width > MAX_WIDTH:
        new_height = round(img.height * MAX_WIDTH / img.width)
        img = img.resize((MAX_WIDTH, new_height), Image.LANCZOS)
    img.save(os.path.join(OUT, out_name), "WEBP", quality=82)
    converted.append((out_name, img.size, os.path.getsize(os.path.join(OUT, out_name)) // 1024))

for name, size, kb in converted:
    print(f"{name} {size} {kb} KB")
print(f"converted {len(converted)} files")
