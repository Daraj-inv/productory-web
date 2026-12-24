"""Product cut-outs -> photos/p-NN.txt, and their shape data -> sv2-geo.js (window.SVG2).
Reads the svb-*.js bundles (git history: cbd2bc7) decoded to /tmp/sv/<product>-<view>.webp.
v: {"<product>-<view>": {p file, o start, n length, ge shape}}"""
import json, os, re, base64, sys, glob
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geom import geom, body_cm, deep, shape, SLEEVELESS
R = '/home/user/productory-web/'; D = json.load(open('/tmp/svd.json')); V = {}; per = {}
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
def mend(f, y0, body):
    """a pale skirt whose folds were lost in the cut-out: fill each row again between its own edges"""
    im = cv2.imread(f, -1); al = im[..., 3].copy(); m = al > 200
    for y in range(y0, im.shape[0]):
        xs = np.where(m[y])[0]; xs = xs[(xs > body[0]) & (xs < body[1])]
        if len(xs) < 20: continue
        xs = xs[[0, *range(4, len(xs) - 4), -1]] if len(xs) > 20 else xs; q = np.arange(xs[0], xs[-1] + 1); miss = ~m[y, q]
        for c in range(3): im[y, q[miss], c] = np.interp(q[miss], xs, im[y, xs, c])
        im[y, q, 3] = 255
    hole = ((im[..., 3] == 255) & ~m).astype(np.uint8); soft = cv2.GaussianBlur(im[..., :3], (0, 0), 5); im[..., :3] = np.where(cv2.dilate(hole, np.ones((5, 5)))[..., None] > 0, soft, im[..., :3])
    cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 92])
MEND = {'white-dress-cat-40-front': (300, (330, 665)), 'moroccan-modest-k2-front': (320, (180, 820)), 'moroccan-modest-k10-front': (700, (0, 1000)), 'abaya-product-c-ab-07-front': (75, (0, 1000)), 'white-dress-cat-32-front': (90, (0, 1000)), 'sportswear-prod-b19-front': (340, (0, 1000)), 'uniform-catalog-h7-front': (610, (400, 760)),
        'uniform-catalog-ww4-front': (520, (440, 560)), 'uniform-catalog-r3-front': (100, (0, 1000)), 'sportswear-prod-t3-front': (700, (0, 1000))}
def patch(f, poly):
    """a flat pale side that was cut away: give it back inside this outline, in the shade around it"""
    im = cv2.imread(f, -1); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.int32(poly)], 255, cv2.LINE_AA)
    old = im[..., 3].astype(np.float32) / 255; ok = (m > 200) & (old > .98) & (im[..., :3].min(2) > 200); tone = np.median(im[..., :3][ok], 0) if ok.sum() > 400 else np.array([238, 236, 236])
    im[..., :3] = np.where(m[..., None] > 0, im[..., :3] * old[..., None] + tone * (1 - old[..., None]), im[..., :3]); im[..., 3] = np.maximum(im[..., 3], m)
    cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 92])
PATCH = {k + '-front': [(x * 2.5, y * 2.5) for x, y in v] for k, v in {
    'productory-wall-17': [(168, 72), (234, 66), (234, 374), (168, 374)], 'productory-mobi-mobile-25': [(130, 28), (295, 26), (295, 370), (130, 372)],
    'productory-blan-39': [(132, 98), (214, 32), (378, 82), (358, 172)], 'productory-blan-41': [(150, 40), (374, 104), (368, 170), (266, 358), (40, 270), (25, 222)],
    'productory-blan-43': [(100, 330), (378, 272), (376, 300), (160, 378)], 'productory-blan-40': [(50, 70), (262, 25), (272, 155), (62, 210)],
    'productory-drin-drink-20': [(22, 70), (217, 62), (217, 336), (22, 336)], 'uniform-catalog-wt5': [(232, 203), (243, 203), (241, 375), (230, 375)]}.items()}
def rect(al, up=1.):
    """largest plain rectangle inside the biggest piece of the product: where a print can really sit"""
    k = 100 / al.shape[1]; m = (cv2.resize(al, (100, round(al.shape[0] * k)), interpolation=cv2.INTER_AREA) > 215).astype(np.uint8)
    n, l, st, _ = cv2.connectedComponentsWithStats(m)
    if n < 2: return None
    b = 1 + st[1:, 4].argmax(); m = (l == b).astype(np.uint8); x0, y0, w0, h0, _ = st[b]
    if up > 0: m[int(y0 + h0 * up):] = 0
    if up < 0: m[:int(y0 + h0 * -up)] = 0
    m = cv2.erode(m, np.ones((3, 3))); H, W = m.shape; hi = np.zeros(W, int); best = (0, None)
    for y in range(H):
        hi = (hi + 1) * m[y]
        for x in np.where(hi)[0]:
            h = hi[x]; a = x
            while a > 0 and hi[a - 1] >= h: a -= 1
            c = x
            while c < W - 1 and hi[c + 1] >= h: c += 1
            w = c - a + 1; s = min(w, h * 1.6) * min(h, w * 1.6)
            if s > best[0]: best = (s, (a, y - h + 1, c + 1, y + 1))
    return [round(float(v) / (W if i % 2 == 0 else H), 3) for i, v in enumerate(best[1])] if best[1] else None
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
def mirror(f, y, cx):
    """one side of a skirt was lost in its own shadow: rebuild it from the other side"""
    im = cv2.imread(f, -1); w = min(cx, im.shape[1] - cx); im[y:, cx:cx + w] = im[y:, cx - w:cx][:, ::-1]; im[y:, cx + w:, 3] = 0; cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 92])
MIRROR = {'blank-dress-pro-dr-12-back': (388, 500)}
OPEN = {'blank-dress-pro-dr-37-back': [(360, 0), (360, 60), (367, 78), (386, 247), (500, 261), (614, 245), (635, 78), (640, 0)]}   # open neck that was left filled with wall
def unfill(f, poly):
    im = cv2.imread(f, -1); m = np.zeros(im.shape[:2], np.uint8); cv2.fillPoly(m, [np.int32(poly)], 255, cv2.LINE_AA); im[..., 3] = np.minimum(im[..., 3], 255 - m); cv2.imwrite(f, im, [cv2.IMWRITE_WEBP_QUALITY, 92])
for c in D['cats']:
    for s in c['subs']:
        for it in s['items']:
            for v in it['v']:
                if it['id'] in ('tee-k2', 'tee-k3') and v == 'front': unhang(f"/tmp/sv/{it['id']}-{v}.webp")
                f = f"/tmp/sv/{it['id']}-{v}.webp"
                if f"{it['id']}-{v}" in MEND: mend(f, *MEND[f"{it['id']}-{v}"])
                if not os.path.exists(f): continue
                if f"{it['id']}-{v}" in PATCH: patch(f, PATCH[f"{it['id']}-{v}"])
                if f"{it['id']}-{v}" in MIRROR: mirror(f, *MIRROR[f"{it['id']}-{v}"])
                if f"{it['id']}-{v}" in OPEN: unfill(f, OPEN[f"{it['id']}-{v}"])
                a = {'p': s['b']}
                if it['t'] == 'top' and v in ('front', 'back', 'top'):
                    im = fill(f); n = it['n']; b = body_cm(n + ' ' + s['n'], it.get('g'))
                    set_ = 'top' in it['v'] or 'bottom' in it['v']
                    if not (set_ and v == 'front'):
                        g = shape(im[..., 3], n, s['n'], it.get('g'), v == 'back', (.383, .617, .2) if it['id'] == 'new-closed-butterfly' else None)   # wide wings: the underarms are not in the outline
                        if g and it['id'] == 'new-abaya-shayla' and v == 'back': g['d'] = 17   # below the scarf
                        if g:
                            a['ge'] = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in g.items()}
                if it['t'] != 'top' and s['n'] != 'Caps & hats' and s['n'] != 'Wall art & prints':
                    al = cv2.imread(f, -1); al = al[..., 3] if al.shape[2] == 4 else np.full(al.shape[:2], 255, np.uint8)
                    q = al > 128; ys, xs = np.where(q); full = q.sum() / max(1, (np.ptp(ys) + 1) * (np.ptp(xs) + 1))
                    st = cv2.connectedComponentsWithStats(cv2.erode(q.astype(np.uint8), np.ones((5, 5))))[2][1:, 4]
                    if full < .82 or (st > q.sum() * .15).sum() > 1:
                        r = rect(al, .5 if s['n'] == 'Socks' else -.45 if re.search('hijab|khimar|scarf|shawl|cap', it['n'], re.I) and s['n'].startswith('Hijab') else 1.)
                        if r: a['ge'] = {'r': r}
                V[f"{it['id']}-{v}"] = a; per.setdefault(s['b'], []).append((f"{it['id']}-{v}", f))
for f in glob.glob(R + 'photos/p-*.txt'): os.remove(f)
for b, l in per.items():
    off = 0
    with open(R + f'photos/p-{b}.txt', 'w') as o:
        for k, f in l:
            raw = open(f, 'rb').read(); line = f"{k}\tdata:image/webp;base64,{base64.b64encode(raw).decode()}\n"; o.write(line); V[k]['o'] = off; V[k]['n'] = len(line) - 1; off += len(line)
# products of the same cut that share one back photo
for k, src in json.load(open(R + 'tools/studio2/shared-backs.json')).items():
    V[k] = dict(V[src]); V[k]['as'] = src
    it = next(((i, q['n']) for c in D['cats'] for q in c['subs'] for i in q['items'] if k.rsplit('-', 1)[0] == i['id']), None); g = V[src].get('ge')
    if it and g and g.get('b'):   # same photo, other size of garment (kids): real cm change
        b = body_cm(it[0]['n'] + ' ' + it[1], it[0].get('g')); r = b / g['b']
        V[k]['ge'] = {**g, 'b': b, 'k': round(g['k'] / r, 5), **{q: round(g[q] * r, 1) for q in ('lw', 'll', 'rw', 'rl') if q in g}}
open(R + 'sv2-geo.js', 'w').write('/* product photos: place in photos/p-NN.txt and garment shape (tools/studio2/geo.py) */\nwindow.SVG2=' + json.dumps({'f': 'photos/p-#.txt', 'v': V}, separators=(',', ':')) + ';\n')
print(len(V), sum('ge' in v for v in V.values()), sorted((b, os.path.getsize(R + f'photos/p-{b}.txt') // 1024) for b in per), os.path.getsize(R + 'sv2-geo.js') // 1024)
import geopair; print(len(geopair.main()), 'corrected from the other side')
