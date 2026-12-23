"""Branded Supplies photos: laptop zip (extracted) -> img/bs/*.webp, plus bs-img.js.

Usage: python3 -I tools/branded/images.py <extracted-zip-folder>
The hero stays a normal file; the other photos are bundled as data URIs in bs-img.js
because the preview is limited to 512 files.
"""
import base64, glob, json, os, re, sys
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
NAMES = {1: 'hero', 2: 'room', 3: 'amenities', 4: 'welcome', 5: 'cups', 6: 'coffee-bags', 7: 'coffee-merch',
         8: 'takeaway', 9: 'burger', 10: 'table', 11: 'bakery', 12: 'dates', 13: 'deli', 14: 'retail-bags',
         15: 'totes', 16: 'gift-set', 17: 'stationery', 18: 'pantry', 19: 'event', 20: 'uniforms', 21: 'clinic',
         22: 'gym', 23: 'print', 24: 'embroidery'}

bundle = {}
for path in glob.glob(os.path.join(sys.argv[1], '**', 'screen.jpeg'), recursive=True):
    n = int(re.match(r'\d+', os.path.basename(os.path.dirname(path)))[0])
    out = os.path.join(ROOT, 'img', 'bs', NAMES[n] + '.webp')
    im = Image.open(path)
    im.convert('RGB').save(out, quality=82, method=6, icc_profile=im.info.get('icc_profile'))
    if n != 1:
        bundle[NAMES[n]] = 'data:image/webp;base64,' + base64.b64encode(open(out, 'rb').read()).decode()
assert len(bundle) == 23, sorted(bundle)
with open(os.path.join(ROOT, 'bs-img.js'), 'w') as f:
    f.write('window.BSIMG=' + json.dumps(dict(sorted(bundle.items()))) + ';\n')
