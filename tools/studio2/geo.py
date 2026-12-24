"""Product cut-outs -> photos/p-NN.txt, and their shape data -> sv2-geo.js (window.SVG2).
Reads the svb-*.js bundles (git history: cbd2bc7) decoded to /tmp/sv/<product>-<view>.webp.
v: {"<product>-<view>": {p file, o start, n length, ge shape}}"""
import json, os, re, base64, sys, glob
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geom import geom, body_cm
R = '/home/user/productory-web/'; D = json.load(open('/tmp/svd.json')); V = {}; per = {}
SLEEVELESS = r'sleeveless|tank|camisole|singlet|vest\b|gilet|strapless|tube top|bandeau'
def deep(n, sub):
    n = n.lower()
    if 'wide strap' in n: return 13
    if re.search(r'scoop|v-neck', n) and not re.search(r'hood', n): return 8
    if re.search(r'hood|zip', n): return 5
    if re.search(r'polo|henley|v-neck|collar|shirt dress', n) and not re.search(r't-shirt dress', n): return 5
    if re.search(r'scrub|kaftan|jalabiya|abaya|thobe|kandura|dishdasha', n): return 9
    return 0
def fill(f):
    """small see-through spots the cut-out left inside a garment"""
    im = cv2.imread(f, -1); m = (im[..., 3] < 200).astype(np.uint8); n, l, st, _ = cv2.connectedComponentsWithStats(m); H, W = m.shape; hit = False
    for i in range(1, n):
        x, y, w, h, a = st[i]
        if 12 < a < 900 and x > 2 and y > 2 and x + w < W - 2 and y + h < H - 2:
            q = cv2.dilate((l == i).astype(np.uint8), np.ones((5, 5)))
            if (im[..., 3][q > 0] > 200).sum() < 8 or (cv2.dilate(q, np.ones((3, 3))) - q)[im[..., 3] < 200].sum(): continue
            im[..., :3] = cv2.inpaint(im[..., :3].copy(), q, 4, cv2.INPAINT_TELEA); im[q > 0, 3] = 255; hit = True
    if hit: cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 92]); print('filled', f)
    return im
def unhang(f):
    """two kids photos were taken on a wooden hanger: take the hanger and hook out of the cut-out"""
    im = cv2.imread(f, -1); hsv = cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2HSV); top = np.zeros(im.shape[:2], bool); top[:300] = True
    wood = ((hsv[..., 1] > 45) & top & (im[..., 3] > 0)).astype(np.uint8)
    if wood.sum() < 2000: return
    wood = cv2.dilate(cv2.morphologyEx(wood, cv2.MORPH_CLOSE, np.ones((9, 9))), np.ones((7, 7)))
    im[wood > 0, 3] = 0
    ys, xs = np.where(wood); im[:ys.min() + 4, :, 3] = 0
    m = (im[..., 3] > 60).astype(np.uint8); n, l, st, _ = cv2.connectedComponentsWithStats(m)
    if n > 1: im[(l != 1 + st[1:, 4].argmax()), 3] = 0
    ys, xs = np.where(im[..., 3] > 60); y0 = ys.min(); im = np.vstack([im[max(0, y0 - 55):], np.zeros((max(0, y0 - 55), im.shape[1], 4), im.dtype)])
    # neck opening, drawn by hand, and the shadow on the wall beside the sleeves
    neck = {'k2': [(370, 0), (390, 66), (410, 95), (430, 93), (500, 92), (570, 93), (592, 95), (611, 66), (630, 0)], 'k3': [(395, 0), (415, 63), (440, 110), (456, 127), (500, 129), (546, 128), (562, 122), (581, 84), (577, 58), (590, 0)]}[f[f.index('tee-') + 4:][:2]]
    cut = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(cut, [np.int32(neck)], 255); im[..., 3] = np.minimum(im[..., 3], 255 - cv2.GaussianBlur(cut, (3, 3), 0))
    g = cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2GRAY)
    for _ in range(16 if 'tee-k2' in f else 0):
        edge = (cv2.erode((im[..., 3] > 60).astype(np.uint8), np.ones((3, 3))) == 0) & (im[..., 3] > 0) & (g < 226); edge[:, 230:770] = False; im[edge, 3] = 0
    cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 92])
for c in D['cats']:
    for s in c['subs']:
        for it in s['items']:
            for v in it['v']:
                if it['id'] in ('tee-k2', 'tee-k3') and v == 'front': unhang(f"/tmp/sv/{it['id']}-{v}.webp")
                f = f"/tmp/sv/{it['id']}-{v}.webp"
                if not os.path.exists(f): continue
                a = {'p': s['b']}
                if it['t'] == 'top' and v in ('front', 'back', 'top'):
                    im = fill(f); n = it['n']; b = body_cm(n + ' ' + s['n'], it.get('g'))
                    set_ = 'top' in it['v'] or 'bottom' in it['v']
                    if not (set_ and v == 'front'):
                        g = geom(im[..., 3], b, bool(re.search(SLEEVELESS, n, re.I)))
                        if g:
                            g['b'] = b; dd = deep(n, s['n'])
                            if dd and v != 'back': g['d'] = dd
                            if re.search(r'hood', n, re.I) and v != 'back': g['p'] = 26 if b > 44 else 18
                            a['ge'] = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in g.items()}
                V[f"{it['id']}-{v}"] = a; per.setdefault(s['b'], []).append((f"{it['id']}-{v}", f))
for f in glob.glob(R + 'photos/p-*.txt'): os.remove(f)
for b, l in per.items():
    off = 0
    with open(R + f'photos/p-{b}.txt', 'w') as o:
        for k, f in l:
            raw = open(f, 'rb').read(); line = f"{k}\tdata:image/webp;base64,{base64.b64encode(raw).decode()}\n"; o.write(line); V[k]['o'] = off; V[k]['n'] = len(line) - 1; off += len(line)
open(R + 'sv2-geo.js', 'w').write('/* product photos: place in photos/p-NN.txt and garment shape (tools/studio2/geo.py) */\nwindow.SVG2=' + json.dumps({'f': 'photos/p-#.txt', 'v': V}, separators=(',', ':')) + ';\n')
print(len(V), sum('ge' in v for v in V.values()), sorted((b, os.path.getsize(R + f'photos/p-{b}.txt') // 1024) for b in per), os.path.getsize(R + 'sv2-geo.js') // 1024)
