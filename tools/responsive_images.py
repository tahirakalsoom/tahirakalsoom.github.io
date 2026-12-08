"""Make smaller copies of large images so phones download less.

Run from the site folder after adding or replacing images:
    python3 tools/responsive_images.py

For every <img src="images/..."> in the HTML pages it:
  * creates  name-800.jpg / name-1200.jpg  (or .png) next to the original when the original is wider
  * adds a srcset="..." listing those sizes, keeping src= as the full-size original
  * adds a sizes="..." hint if the image doesn't have one yet (a sensible default)

The originals are never changed. Re-running is safe.
Needs Pillow:  pip install pillow
"""
import glob
import os
import re

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WIDTHS = [800, 1200]
DEFAULT_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px'
VARIANT = re.compile(r'-(\d+)\.(jpg|png)$')


def variants_for(src):
    """Create the smaller copies of one image; return srcset entries."""
    path = os.path.join(ROOT, src)
    if not os.path.exists(path) or VARIANT.search(src):
        return []
    with Image.open(path) as im:
        width, height = im.size
        base, ext = os.path.splitext(src)
        entries = []
        for w in WIDTHS:
            if width <= w * 1.15:
                continue
            out_rel = f'{base}-{w}{ext}'
            out = os.path.join(ROOT, out_rel)
            if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(path):
                small = im.resize((w, round(height * w / width)), Image.LANCZOS)
                if ext.lower() == '.png':
                    small.save(out, optimize=True)
                else:
                    small.convert('RGB').save(out, quality=82, optimize=True, progressive=True)
            entries.append(f'{out_rel} {w}w')
        if entries:
            entries.append(f'{src} {width}w')
        return entries


def process(html):
    def fix(match):
        tag = match.group(0)
        src = re.search(r'\ssrc="(images/[^"]+)"', tag)
        if not src:
            return tag
        entries = variants_for(src.group(1))
        tag = re.sub(r'\ssrcset="[^"]*"', '', tag)
        if not entries:
            return tag
        tag = tag.replace(src.group(0), f'{src.group(0)} srcset="{", ".join(entries)}"', 1)
        if ' sizes="' not in tag:
            tag = tag.replace(' srcset="', f' sizes="{DEFAULT_SIZES}" srcset="', 1)
        return tag
    return re.sub(r'<img\b[^>]*>', fix, html)


if __name__ == '__main__':
    for page in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
        with open(page) as f:
            old = f.read()
        new = process(old)
        if new != old:
            with open(page, 'w') as f:
                f.write(new)
            print('updated', os.path.basename(page))
