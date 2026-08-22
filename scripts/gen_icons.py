"""將 logo.png 轉為網站圖示（favicon.ico / icon.png / apple-icon.png）
與品牌圖檔（public/brand/logo-192.png、logo-512.png）。

logo.png 為白底方形字標，先以「近白且近中性」遮罩去背成 RGBA（含 B/R/O 等
字腔內的白，否則深色站台底上會發亮），再裁去透明邊界、補 4% 留白、補成
正方形，讓各尺寸輸出構圖一致且不被裁切。iOS 圖示不吃透明，另外貼回白底。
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


def trimmed_square(img: Image.Image) -> Image.Image:
    """依 alpha 裁去透明邊界，補 4% 留白後以透明底補成正方形。"""
    box = img.getchannel("A").getbbox()
    if box:
        img = img.crop(box)
    side = max(img.size) + round(max(img.size) * PAD_RATIO) * 2
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(img, ((side - img.width) // 2, (side - img.height) // 2))
    return square


def main() -> None:
    logo = trimmed_square(keyed_logo(SRC))
    outputs = []

    # favicon.ico：16/32/48/64 px 多尺寸，各尺寸自行預乘縮放（PIL 內建縮放不預乘）
    # 需存成 RGBA，Next.js 的 ICO 解碼器只吃 RGBA 的內嵌 PNG（RGB 會導致 build 失敗）
    frames = [resize_rgba(logo, s) for s in (64, 48, 32, 16)]
    favicon_path = "app/favicon.ico"
    frames[0].save(
        favicon_path,
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
        append_images=frames[1:],
    )
    outputs.append(favicon_path)

    # icon.png：192×192 透明
    icon_path = "app/icon.png"
    resize_rgba(logo, 192).save(icon_path, format="PNG", optimize=True)
    outputs.append(icon_path)

    # apple-icon.png：180×180，白底再留 8% 邊（iOS 圖示不吃透明、不裁圓角）
    apple_size = 180
    pad = round(apple_size * 0.08)
    inner = resize_rgba(logo, apple_size - pad * 2)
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
