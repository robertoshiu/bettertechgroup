"""將 logo.png 轉為網站圖示（favicon.ico / icon.png / apple-icon.png）
與品牌圖檔（public/brand/logo-192.png、logo-512.png）。

logo.png 為白底方形字標，先以「近白且近中性」遮罩去背成 RGBA（含 B/R/O 等
字腔內的白，否則深色站台底上會發亮），再裁去透明邊界、補留白、補成正方形，
讓各尺寸輸出構圖一致且不被裁切。iOS 圖示不吃透明，另外貼回白底。

favicon.ico / icon.png / apple-icon.png 只用上方的 BST 圖標（不含下方
wordmark 文字）——瀏覽器分頁小尺寸下完整字標會糊成一團看不清楚；
public/brand 品牌圖檔仍用完整字標（圖標＋文字）。
"""
import os

import numpy as np
from PIL import Image, ImageFilter

SRC = "logo.png"
WHITE = (255, 255, 255)
BG_BRIGHT = 238  # min(R,G,B) ≥ 此值視為白底
BG_SAT = 12  # max−min ≤ 此值視為中性色（避免咬掉藍字與銀色字標本體）
EDGE_ERODE = 2  # 邊緣內縮 px：吃掉與白底混色的過渡像素，深色底才不會有白邊
EDGE_FEATHER = 1.0  # 邊緣羽化半徑 px
PAD_RATIO = 0.04  # 裁切後補回的留白比例
MONOGRAM_PAD_RATIO = 0.06  # 圖標（不含 wordmark）裁切後補回的留白比例
MONOGRAM_MIN_HEIGHT_RATIO = 0.45  # 圖標裁切安全下限，避免誤判分隔列


def keyed_logo(path: str) -> Image.Image:
    """白底去背：近白＋近中性的像素設為透明，邊緣內縮後羽化。"""
    rgb = np.asarray(Image.open(path).convert("RGB"))
    lo = rgb.min(axis=2).astype(np.int16)
    sat = rgb.max(axis=2).astype(np.int16) - lo
    bg = (lo >= BG_BRIGHT) & (sat <= BG_SAT)

    alpha = Image.fromarray(np.where(bg, 0, 255).astype(np.uint8), "L")
    alpha = alpha.filter(ImageFilter.MinFilter(EDGE_ERODE * 2 + 1))
    core = np.asarray(alpha) > 127
    alpha = alpha.filter(ImageFilter.GaussianBlur(EDGE_FEATHER))

    # 邊緣色彩外推：羽化帶取用圖形本色，避免殘留的白底混色形成光暈
    color = Image.fromarray(np.where(core[..., None], rgb, 255).astype(np.uint8), "RGB")
    for _ in range(EDGE_ERODE):
        color = color.filter(ImageFilter.MinFilter(3))

    return Image.merge("RGBA", (*color.split(), alpha))


def resize_rgba(img: Image.Image, side: int) -> Image.Image:
    """預乘 alpha 後縮放，避免透明區的白色滲進邊緣。"""
    a = np.asarray(img).astype(np.float32)
    weight = a[..., 3:4] / 255.0
    premul = np.dstack([a[..., :3] * weight, a[..., 3]]).astype(np.uint8)
    small = Image.fromarray(premul, "RGBA").resize((side, side), Image.LANCZOS)

    s = np.asarray(small).astype(np.float32)
    weight = s[..., 3:4] / 255.0
    rgb = np.divide(s[..., :3], weight, out=np.zeros_like(s[..., :3]), where=weight > 0)
    return Image.fromarray(
        np.dstack([np.clip(rgb, 0, 255), s[..., 3]]).astype(np.uint8), "RGBA"
    )


def trimmed_square(img: Image.Image, pad_ratio: float = PAD_RATIO) -> Image.Image:
    """依 alpha 裁去透明邊界，補留白（預設 4%）後以透明底補成正方形。"""
    box = img.getchannel("A").getbbox()
    if box:
        img = img.crop(box)
    side = max(img.size) + round(max(img.size) * pad_ratio) * 2
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(img, ((side - img.width) // 2, (side - img.height) // 2))
    return square


def monogram(keyed: Image.Image) -> Image.Image:
    """從去背後的完整字標裁出上方 BST 圖標，捨棄下方的 wordmark 文字。

    逐列計算 alpha>0 的像素數（列投影），在圖片垂直中點以下找出最大的一段
    「全空列」——即圖標底部與文字頂部之間的間隔，裁去該間隔（含）以下的內容，
    只留下圖標本身。"""
    projection = (np.asarray(keyed.getchannel("A")) > 0).sum(axis=1)
    h = projection.shape[0]
    mid = h // 2

    runs = []
    start = None
    for y in range(mid, h):
        if projection[y] == 0:
            if start is None:
                start = y
        elif start is not None:
            runs.append((start, y))
            start = None
    # 若空白一路延伸到圖片底邊，start 不會被關閉、不會併入 runs——
    # 那是文字下方的留白邊界，不是圖標與文字間的間隔，本就該排除。

    if not runs:
        raise ValueError("monogram(): 中點以下找不到圖標與文字間的空白間隔")

    split_row = max(runs, key=lambda r: r[1] - r[0])[0]
    kept_ratio = split_row / h
    assert kept_ratio >= MONOGRAM_MIN_HEIGHT_RATIO, (
        f"monogram(): 裁切僅保留 {kept_ratio:.1%} 高度，疑似誤判分隔列"
        f"（split_row={split_row}）"
    )
    print(f"monogram(): split row = {split_row}/{h} ({kept_ratio:.1%} kept)")

    return keyed.crop((0, 0, keyed.width, split_row))


def main() -> None:
    keyed = keyed_logo(SRC)
    logo = trimmed_square(keyed)
    mono = trimmed_square(monogram(keyed), pad_ratio=MONOGRAM_PAD_RATIO)
    outputs = []

    # favicon.ico：16/32/48/64 px 多尺寸，改用僅圖標（無 wordmark）的裁切——
    # 完整字標含文字在瀏覽器分頁小尺寸下會糊成一團看不清楚。
    # 各尺寸自行預乘縮放（PIL 內建縮放不預乘），需存成 RGBA，
    # Next.js 的 ICO 解碼器只吃 RGBA 的內嵌 PNG（RGB 會導致 build 失敗）
    frames = [resize_rgba(mono, s) for s in (64, 48, 32, 16)]
    favicon_path = "app/favicon.ico"
    frames[0].save(
        favicon_path,
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
        append_images=frames[1:],
    )
    outputs.append(favicon_path)

    # icon.png：192×192 透明，僅圖標
    icon_path = "app/icon.png"
    resize_rgba(mono, 192).save(icon_path, format="PNG", optimize=True)
    outputs.append(icon_path)

    # apple-icon.png：180×180，僅圖標白底再留 10% 邊（iOS 圖示不吃透明、不裁圓角）
    apple_size = 180
    pad = round(apple_size * 0.10)
    inner = resize_rgba(mono, apple_size - pad * 2)
    apple = Image.new("RGB", (apple_size, apple_size), WHITE)
    apple.paste(inner, (pad, pad), inner)
    apple_path = "app/apple-icon.png"
    apple.save(apple_path, format="PNG", optimize=True)
    outputs.append(apple_path)

    # public/brand：導覽列與頁尾用的品牌圖檔（透明去背）
    for size in (192, 512):
        brand_path = f"public/brand/logo-{size}.png"
        resize_rgba(logo, size).save(brand_path, format="PNG", optimize=True)
        outputs.append(brand_path)

    for path in outputs:
        with Image.open(path) as im:
            print(f"{path} {im.size} {im.mode} {os.path.getsize(path)} bytes")


if __name__ == "__main__":
    main()
