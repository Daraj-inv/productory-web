"""Tee cut-outs in the same format as the registry studio images (600px RGBA, product fitted 90%)."""
import json, re, base64, io, os, numpy as np
from PIL import Image
R = '/home/user/productory-web/'
OUT = '/tmp/reg/sv/'
def js(f):
    s = open(R + f).read(); return json.loads(s[s.index('{'):s.rindex('}') + 1])
bk = js('ts-back.js'); cat = js('catalogue-data.js')
rich = [r for c in cat['cats'] for s in c['subs'] for r in s.get('rich', [])]
def du(d): return Image.open(io.BytesIO(base64.b64decode(d.split(',', 1)[1])))
meta = json.load(open('/tmp/reg/sv-meta.json'))
def cut(photo, mask, key):
    a = np.asarray(mask.convert('RGBA').split()[3])
    ys, xs = np.where(a > 128); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    rgba = photo.convert('RGBA'); rgba.putalpha(mask.convert('RGBA').split()[3])
    c = rgba.crop((x0, y0, x1, y1)); S = 600
    sc = min(S * .9 / c.width, S * .9 / c.height); nw, nh = round(c.width * sc), round(c.height * sc)
    c = c.resize((nw, nh), Image.LANCZOS); o = Image.new('RGBA', (S, S), (0, 0, 0, 0)); ox, oy = (S - nw) // 2, (S - nh) // 2
    o.paste(c, (ox, oy), c); o.save(OUT + key + '.webp', quality=74, method=6)
    arr = np.asarray(c.convert('RGB')).reshape(-1, 3)[np.asarray(c.split()[3]).reshape(-1) > 200]; m = arr.mean(0)
    meta[key] = {'bb': [ox / S, oy / S, (ox + nw) / S, (oy + nh) / S], 'w': bool(m.min() > 196 and m.max() - m.min() < 22), 'c': '#%02x%02x%02x' % tuple(int(x) for x in m)}
for r in rich:
    c = r['c']
    if not os.path.exists(R + f'img/ts/{c}.webp'): print('no', c); continue
    cut(Image.open(R + f'img/ts/{c}.webp'), Image.open(R + f'img/ts/{c}-m.webp'), f'tee-{c}-front')
    if c in bk: cut(du(bk[c]['p']), du(bk[c]['m']), f'tee-{c}-back')
json.dump(meta, open('/tmp/reg/sv-meta-tees.json', 'w'))
print(len(rich), 'tees')
