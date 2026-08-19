"""將 Noto Sans TC 子集化為僅含本站實際使用的字符（woff2）。

收集 content/、app/、components/ 原始碼中的所有字元，加上 ASCII 可見字元，
輸出至 public/fonts/。之後改文案若用到新字，重跑此腳本即可。
"""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIRS = ["content", "app", "components"]
SRC_FONT_DIR = os.path.join(ROOT, "scripts", "fonts-src")
OUT_DIR = os.path.join(ROOT, "public", "fonts")
os.makedirs(OUT_DIR, exist_ok=True)

chars = set(chr(c) for c in range(0x20, 0x7F))  # ASCII 可見字元
chars.update("　、。，；：？！「」『』（）《》〈〉—…·×～％")

for d in SRC_DIRS:
    for dirpath, _, files in os.walk(os.path.join(ROOT, d)):
        for f in files:
            if f.endswith((".ts", ".tsx", ".css", ".md")):
                with open(os.path.join(dirpath, f), encoding="utf-8") as fh:
                    chars.update(fh.read())

# 排除控制字元
chars = {c for c in chars if ord(c) >= 0x20 and c not in "\x7f"}
text = "".join(sorted(chars))
text_file = os.path.join(SRC_FONT_DIR, "glyphs.txt")
with open(text_file, "w", encoding="utf-8") as fh:
    fh.write(text)
print(f"glyphs: {len(chars)}")

for src, weight in [("NotoSansTC-Regular.otf", "400"), ("NotoSansTC-Bold.otf", "700")]:
    out = os.path.join(OUT_DIR, f"noto-sans-tc-{weight}.woff2")
    subprocess.run(
        [
            sys.executable, "-m", "fontTools.subset",
            os.path.join(SRC_FONT_DIR, src),
            f"--text-file={text_file}",
            f"--output-file={out}",
            "--flavor=woff2",
            "--layout-features=*",
            "--no-hinting",
            "--desubroutinize",
        ],
        check=True,
    )
    print(out, os.path.getsize(out) // 1024, "KB")
