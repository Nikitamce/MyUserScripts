"""Собирает сцену «группа» из одиночной сцены: пять космонавтов разного цвета. Нужен Pillow."""
import colorsys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter

I = Path(__file__).resolve().parent.parent / 'assets' / 'images'
W, H = 1920, 1080
load = lambda n, m: Image.open(I / n).convert(m).resize((W, H), Image.LANCZOS)
full, clean, mask = load('full.webp', 'RGB'), load('clean.webp', 'RGB'), load('mask.webp', 'L')
box = mask.point(lambda v: 255 if v > 20 else 0).getbbox()
fig, fm = full.crop(box), mask.crop(box)

# (центр x, низ y, высота фигуры, сдвиг оттенка, отражение), от дальних к ближним: в этом порядке они исчезают
CREW = [(.36, .80, .56, .45, True), (.655, .81, .58, .62, False), (.17, .90, .72, .80, False), (.84, .91, .74, .22, True), (.50, .985, .88, 0, False)]

def recolor(im, d):
    if not d:
        return im
    h, s, v = im.convert('HSV').split()
    shifted = Image.merge('HSV', (h.point(lambda x: int(x + d * 255) % 256), s, v)).convert('RGB')
    # перекрашиваем только бирюзовые детали, ткань и металл остаются как были
    sel = ImageChops.multiply(h.point(lambda x: 255 if 75 < x < 165 else 0), s.point(lambda x: min(255, x * 2)))
    return Image.composite(shifted, im, sel.filter(ImageFilter.GaussianBlur(1)))

out, bg = clean.copy(), clean.copy()
om, lab = Image.new('L', (W, H), 0), Image.new('L', (W, H), 0)
for i, (cx, by, hh, hue, flip) in enumerate(CREW):
    h = int(hh * H); w = int(fig.width * h / fig.height); x, y = int(cx * W - w / 2), int(by * H) - h
    f, m = recolor(fig, hue).resize((w, h), Image.LANCZOS), fm.resize((w, h), Image.LANCZOS)
    if flip:
        f, m = f.transpose(Image.FLIP_LEFT_RIGHT), m.transpose(Image.FLIP_LEFT_RIGHT)
    sh = Image.new('L', (W, H), 0)
    ImageDraw.Draw(sh).ellipse((x + w * .08, by * H - h * .045, x + w * 1.05, by * H + h * .02), fill=150)
    out.paste((14, 10, 8), (0, 0), sh.filter(ImageFilter.GaussianBlur(h * .018)))
    out.paste(f, (x, y), m); om.paste(255, (x, y), m)
    lab.paste(i * 30 + 15, (x, y), m.point(lambda v: 255 if v > 127 else 0))
out.save(I / 'group_full.webp', quality=90); bg.save(I / 'group_clean.webp', quality=88)
om.convert('RGB').save(I / 'group_mask.webp', quality=85); lab.resize((W // 2, H // 2), Image.NEAREST).save(I / 'group_labels.png')
