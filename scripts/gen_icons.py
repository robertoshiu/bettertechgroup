"""將 logo.png 轉為網站圖示（favicon.ico / icon.png / apple-icon.png）。

logo.png 背景已透明，直接用 LANCZOS 縮放即可；
apple-icon 因 iOS 不支援透明背景，需疊在品牌底色（--color-ink）上。
"""
import os

from PIL import Image

SRC = "logo.png"
INK = "#0a0e17"  # app/globals.css --color-ink

logo = Image.open(SRC).convert("RGBA")

# favicon.ico：16/32/48/64 px 多尺寸
favicon_path = "app/favicon.ico"
logo.save(favicon_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

# icon.png：192×192
icon = logo.resize((192, 192), Image.LANCZOS)
icon_path = "app/icon.png"
icon.save(icon_path, format="PNG", optimize=True)

# apple-icon.png：180×180，疊在 ink 底色上（約 8% 留白）
apple_size = 180
pad = round(apple_size * 0.08)
inner = apple_size - pad * 2
logo_resized = logo.resize((inner, inner), Image.LANCZOS)
apple = Image.new("RGBA", (apple_size, apple_size), INK)
apple.paste(logo_resized, (pad, pad), logo_resized)
apple = apple.convert("RGB")
apple_path = "app/apple-icon.png"
apple.save(apple_path, format="PNG", optimize=True)

for path in (favicon_path, icon_path, apple_path):
    print(f"{path} {os.path.getsize(path)} bytes")
