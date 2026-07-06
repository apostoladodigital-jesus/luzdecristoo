from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent / 'images'

files = [
    ('sam-ueGaQiHV86o-unsplash.jpg', 'sam-ueGaQiHV86o-unsplash.webp', (1600, 1600)),
    ('guido.png', 'guido.webp', (800, 800)),
    ('carloo.png', 'carloo.webp', (800, 800)),
    ('gianna.png', 'gianna.webp', (800, 800)),
    ('teresa.png', 'teresa.webp', (800, 800)),
]

for src_name, dst_name, size in files:
    src = root / src_name
    dst = root / dst_name
    if not src.exists():
        print(f'SKIP {src_name}: not found')
        continue

    with Image.open(src) as img:
        if img.mode in {'RGBA', 'LA', 'P'}:
            img = img.convert('RGBA')
        else:
            img = img.convert('RGB')
        img.thumbnail(size, Image.Resampling.LANCZOS)
        img.save(dst, format='WEBP', quality=75, optimize=True)
    print(f'{src_name} -> {dst_name}')
