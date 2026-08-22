"""將 Noto Sans TC/SC/JP 子集化為僅含本站實際使用的字符（woff2）。

多語系（zh-TW 預設，另有 zh-CN／ja／en）字型子集腳本：
1. 確保 scripts/fonts-src/ 下有六個來源 OTF，缺的話自 notofonts 官方倉庫下載。
2. 依語系收集原始碼／文案中出現的字元，組成 common／tc／sc／jp 四組字集。
3. 用 fontTools.subset 分別子集化 TC／SC／JP 的 Regular／Bold，輸出至 public/fonts/。
4. 子集完成後回頭檢查 woff2 的 cmap 是否涵蓋各語系實際文案用字，印出 PASS/FAIL。

之後改文案若用到新字，重跑此腳本即可（zh-cn.ts／ja.ts／en.ts 目前可能仍是
沿用 zh-TW 的 stub，翻譯填入後重跑即會納入新字）。
"""
import os
import subprocess
import sys
import urllib.request

from fontTools.ttLib import TTFont

# Windows 終端機預設編碼常非 UTF-8，印出 CJK 缺字時會噴 UnicodeEncodeError，這裡強制改為 UTF-8。
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_FONT_DIR = os.path.join(ROOT, "scripts", "fonts-src")
OUT_DIR = os.path.join(ROOT, "public", "fonts")
CONTENT_DIR = os.path.join(ROOT, "content")
LOCALES_DIR = os.path.join(CONTENT_DIR, "locales")
os.makedirs(OUT_DIR, exist_ok=True)

NOTO_URL = "https://github.com/notofonts/noto-cjk/raw/main/Sans/SubsetOTF/{script}/NotoSans{script}-{weight}.otf"


def ensure_source(script, weight):
    """確保 scripts/fonts-src/NotoSans{script}-{weight}.otf 存在，不存在則下載。"""
    filename = f"NotoSans{script}-{weight}.otf"
    path = os.path.join(SRC_FONT_DIR, filename)
    if os.path.exists(path):
        return path
    url = NOTO_URL.format(script=script, weight=weight)
    print(f"下載中：{filename} ← {url}")
    urllib.request.urlretrieve(url, path)
    with open(path, "rb") as fh:
        magic = fh.read(4)
    if magic != b"OTTO":
        os.remove(path)
        sys.exit(f"錯誤：{filename} 下載內容非有效 OTF（開頭 bytes={magic!r}）")
    print(f"完成：{filename}")
    return path


for _script in ("TC", "SC", "JP"):
    for _weight in ("Regular", "Bold"):
        ensure_source(_script, _weight)


def read_chars(paths):
    chars = set()
    for p in paths:
        if os.path.exists(p):
            with open(p, encoding="utf-8") as fh:
                chars.update(fh.read())
    return chars


def walk_chars(dirs, exts):
    chars = set()
    for d in dirs:
        for dirpath, _, files in os.walk(os.path.join(ROOT, d)):
            for f in files:
                if f.endswith(exts):
                    with open(os.path.join(dirpath, f), encoding="utf-8") as fh:
                        chars.update(fh.read())
    return chars


def clean(chars):
    return {c for c in chars if ord(c) >= 0x20 and c != "\x7f"}


common = set(chr(c) for c in range(0x20, 0x7F))
common.update("　、。，；：？！「」『』（）《》〈〉—…·×～％")
common.update(walk_chars(["app", "components", "lib"], (".ts", ".tsx", ".css")))
common.update(read_chars([
    os.path.join(CONTENT_DIR, "types.ts"),
    os.path.join(CONTENT_DIR, "index.ts"),
]))
common = clean(common)

tc = clean(common | read_chars([
    os.path.join(CONTENT_DIR, "site.ts"),
    os.path.join(CONTENT_DIR, "equipment.ts"),
    os.path.join(CONTENT_DIR, "ai-benchmarks.ts"),
    os.path.join(CONTENT_DIR, "ui.ts"),
    os.path.join(LOCALES_DIR, "zh-tw.ts"),
    os.path.join(LOCALES_DIR, "en.ts"),
]))
sc = clean(common | read_chars([os.path.join(LOCALES_DIR, "zh-cn.ts")]) | set("顯藝科技倍特爾"))
jp = clean(common | read_chars([os.path.join(LOCALES_DIR, "ja.ts")]) | set("顯藝科技倍特爾"))

glyph_sets = {}
for name, charset in [("tc", tc), ("sc", sc), ("jp", jp)]:
    text_file = os.path.join(SRC_FONT_DIR, f"glyphs-{name}.txt")
    with open(text_file, "w", encoding="utf-8") as fh:
        fh.write("".join(sorted(charset)))
    print(f"{name} glyphs: {len(charset)}")
    glyph_sets[name] = (text_file, charset)

SUBSET_JOBS = [
    ("tc", "TC", "Regular", "400"),
    ("tc", "TC", "Bold", "700"),
    ("sc", "SC", "Regular", "400"),
    ("sc", "SC", "Bold", "700"),
    ("jp", "JP", "Regular", "400"),
    ("jp", "JP", "Bold", "700"),
]

outputs = {}
for tag, script, weight_name, weight in SUBSET_JOBS:
    src = os.path.join(SRC_FONT_DIR, f"NotoSans{script}-{weight_name}.otf")
    text_file, _ = glyph_sets[tag]
    out = os.path.join(OUT_DIR, f"noto-sans-{tag}-{weight}.woff2")
    subprocess.run(
        [
            sys.executable, "-m", "fontTools.subset",
            src,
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
    outputs[(tag, weight)] = out


def cmap_chars(path):
    font = TTFont(path)
    return set(chr(c) for c in font.getBestCmap().keys())


def cjk_only(chars):
    return {c for c in chars if ord(c) > 0x2E80}


any_cjk_warning = False
for tag, label, charset in [("tc", "TC", tc), ("sc", "SC", sc), ("jp", "JP", jp)]:
    for weight in ("400", "700"):
        covered = cmap_chars(outputs[(tag, weight)])
        missing = sorted(charset - covered)
        if missing:
            print(f"{label} {weight} 缺字: {''.join(missing)}")
            cjk_missing = cjk_only(set(missing))
            if cjk_missing:
                print(f"WARNING: {label} {weight} 缺少 CJK 字元: {''.join(sorted(cjk_missing))}")
                any_cjk_warning = True
        else:
            print(f"{label} {weight} 缺字: 無")

zh_cn_required = cjk_only(read_chars([os.path.join(LOCALES_DIR, "zh-cn.ts")]))
ja_required = cjk_only(read_chars([os.path.join(LOCALES_DIR, "ja.ts")]))
zh_tw_required = cjk_only(read_chars([
    os.path.join(CONTENT_DIR, "site.ts"),
    os.path.join(CONTENT_DIR, "equipment.ts"),
    os.path.join(CONTENT_DIR, "ai-benchmarks.ts"),
    os.path.join(CONTENT_DIR, "ui.ts"),
    os.path.join(LOCALES_DIR, "zh-tw.ts"),
]))


def check(label, required, covered_path):
    missing = sorted(required - cmap_chars(covered_path))
    status = "PASS" if not missing else "FAIL"
    print(f"{status}: {label}" + ("" if not missing else f"（缺字: {''.join(missing)}）"))
    return not missing


critical_ok = True
critical_ok &= check("SC woff2 (400) 涵蓋 zh-cn.ts", zh_cn_required, outputs[("sc", "400")])
critical_ok &= check("SC woff2 (700) 涵蓋 zh-cn.ts", zh_cn_required, outputs[("sc", "700")])
critical_ok &= check("JP woff2 (400) 涵蓋 ja.ts", ja_required, outputs[("jp", "400")])
critical_ok &= check("JP woff2 (700) 涵蓋 ja.ts", ja_required, outputs[("jp", "700")])
critical_ok &= check("TC woff2 (400) 涵蓋 zh-TW 原始文案", zh_tw_required, outputs[("tc", "400")])
critical_ok &= check("TC woff2 (700) 涵蓋 zh-TW 原始文案", zh_tw_required, outputs[("tc", "700")])

if any_cjk_warning:
    print("WARNING: 部分語系有缺字，請確認來源字型或文案。")
if not critical_ok:
    sys.exit(1)
sys.exit(0)
