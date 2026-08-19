"""將 images/M-*.png 轉為 public/media/m-*.webp（品質 82，覆蓋佔位圖）。

缺圖的編號（m-about-02、m-contact-01、m-og-01、m-svc-02~04、m-tex-01）
保留既有佔位圖不動。
"""
import os

from PIL import Image

SRC = "images"
OUT = "public/media"

converted = []
for f in sorted(os.listdir(SRC)):
    name, ext = os.path.splitext(f)
    if ext.lower() != ".png" or not name.startswith("M-"):
        continue
    out_name = name.lower().replace("_", "-") + ".webp"
    img = Image.open(os.path.join(SRC, f)).convert("RGB")
    img.save(os.path.join(OUT, out_name), "WEBP", quality=82)
    converted.append((out_name, img.size, os.path.getsize(os.path.join(OUT, out_name)) // 1024))

for name, size, kb in converted:
    print(f"{name} {size} {kb} KB")
print(f"converted {len(converted)} files")
