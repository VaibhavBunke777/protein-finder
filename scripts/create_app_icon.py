import os
import subprocess
from PIL import Image, ImageDraw, ImageFont

def generate_icon():
    # 1024x1024 master icon
    size = (1024, 1024)
    img = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Squircle / rounded rect for macOS standard app icon
    # Margin ~ 100px
    x0, y0, x1, y1 = 100, 100, 924, 924
    radius = 200

    # Draw gradient background (emerald to cyan dark theme)
    # Create background mask with rounded rectangle
    mask = Image.new("L", size, 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=255)

    # Gradient base
    gradient = Image.new("RGBA", size, (0, 0, 0, 0))
    g_draw = ImageDraw.Draw(gradient)
    for y in range(y0, y1):
        ratio = (y - y0) / (y1 - y0)
        # Deep slate to dark emerald
        r = int(10 + (5 - 10) * ratio)
        g = int(22 + (45 - 22) * ratio)
        b = int(40 + (35 - 40) * ratio)
        g_draw.line([(x0, y), (x1, y)], fill=(r, g, b, 255))

    img.paste(gradient, (0, 0), mask)

    # Outer border
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, outline=(16, 185, 129, 200), width=12)

    # Inner circular shield glow
    center_x, center_y = 512, 512
    draw.ellipse([300, 300, 724, 724], fill=(15, 23, 42, 240), outline=(6, 182, 212, 180), width=8)

    # Draw stylized DNA / Protein Barbell / Shield Icon
    # Central Shield
    shield_pts = [
        (512, 360),
        (650, 410),
        (630, 570),
        (512, 670),
        (394, 570),
        (374, 410)
    ]
    draw.polygon(shield_pts, fill=(16, 185, 129, 230), outline=(255, 255, 255, 255))

    # Inner checkmark / protein symbol
    check_pts = [
        (450, 510),
        (495, 560),
        (580, 460)
    ]
    draw.line(check_pts, fill=(15, 23, 42, 255), width=24, joint="curve")

    # Text at bottom
    # Save master
    os.makedirs("AppIcon.iconset", exist_ok=True)
    
    icon_sizes = [
        (16, "icon_16x16.png"),
        (32, "icon_16x16@2x.png"),
        (32, "icon_32x32.png"),
        (64, "icon_32x32@2x.png"),
        (128, "icon_128x128.png"),
        (256, "icon_128x128@2x.png"),
        (256, "icon_256x256.png"),
        (512, "icon_256x256@2x.png"),
        (512, "icon_512x512.png"),
        (1024, "icon_512x512@2x.png"),
    ]

    for s, name in icon_sizes:
        resized = img.resize((s, s), Image.Resampling.LANCZOS)
        resized.save(os.path.join("AppIcon.iconset", name))

    # Compile to AppIcon.icns
    subprocess.run(["iconutil", "-c", "icns", "AppIcon.iconset", "-o", "AppIcon.icns"], check=True)
    print("AppIcon.icns generated successfully!")

if __name__ == "__main__":
    generate_icon()
