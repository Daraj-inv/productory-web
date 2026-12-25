"""Sleeves that geo.py and seam.py could not find (loose abayas, dresses, uniforms): the line between arm and body is
given by hand, in percent of the photo, from the shoulder to the inside of the cuff. The outline, middle, width, length
and slope of both sleeves are worked out from it and saved in sv2-geo.js. Run last:  python3 tools/studio2/arms.py"""
import json, os, sys
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from seam import load_js, R
# name of the photo: points on the left side of the photo; the right side is the mirror image
A = {'blank-dress-pro-dr-19': ('33,14 36,27 36.3,42 34.7,58 33.3,75', '33,14 36,27 36.3,42 34.7,58 33.3,75'),
 'new-skater-tee-dress': ('33.7,8 36,17 37,25', '34.3,8 35.3,15 36.6,25.5'),
 'new-maxi-tee-dress': ('37.5,7 39.5,16 40.1,20.5', '37.3,7.5 38.7,15 40,21.2'),
 't-shirt-dress-c-dr-42': ('32,11 35.5,36 33.5,46', '32,11 34,33 33.5,46'),
 'abaya-product-c-ab-01': ('38.5,10 38.3,28 37,49', '39,10.5 39.5,28 38.5,50.5'),
 'new-oversized-abaya': ('38.5,8.5 38.3,27 37.5,50.5', '37.5,9.5 37.7,25 37.2,36 34,51'),
 'abaya-product-c-ab-04': ('37.5,10.5 39.2,28 39.7,35 37.5,51', '39,12.5 41,24 41.5,33 40,42 38.7,51'),
 'abaya-product-c-ab-08': ('39.5,9 41,24 40.3,35 40.3,48', '39.5,9 40.3,20 40.5,32 40.6,49'),
 'abaya-product-c-ab-11': ('38.5,9.5 38.3,24 37.5,35 37,48.5', '39.5,10 40.7,22 40.3,36 39,47.5'),
 'white-dress-cat-27': ('38.7,10 38,22 38.2,36 38.2,49', '39.5,10.5 39.7,25 39.3,38 38.3,49'),
 'white-dress-cat-28': ('38.7,9 39.5,20 38.3,33 37.9,47', '40,10.5 38,25 37.5,35 36.2,49'),
 'white-dress-cat-29': ('38.7,10.5 40.5,25 38.5,37 38.2,51.5', '39.5,10.5 41.7,27 40.3,38 39.2,51'),
 'white-dress-cat-34': ('38.7,11 39,25 38,38 37.2,50', '40,12 40,25 39,37 37.3,52'),
 'moroccan-modest-mr2': ('39.5,8.5 41,18 42.3,27 40.5,35 39.2,45',),
 'moroccan-modest-mr3': ('39.5,8 41,19 42,27 39.5,36 38.7,46',),
 'moroccan-modest-mr1': ('39.7,22 42,34 41.5,42 39,57',),
 'moroccan-modest-mr6': ('38.5,8 40,20 40.3,28 38.5,39 37.2,47.5',),
 'moroccan-modest-mr7': ('29,10 33.5,33 32.5,50 28,79',),
 'moroccan-modest-mr4': ('40,22 42,31 41,43 39,54.5',),
 'white-dress-cat-33': ('39,8 40.3,21 39,35 37.8,48.3', '39.5,8 38.5,20 37.3,33 37.3,42'),
 'white-dress-cat-35': ('38.7,8 41.2,20 41.2,27 39.5,38 38.1,46', '39,8 41,20 41.3,29 39.5,40 38.6,46'),
 'white-dress-cat-36': ('38.7,9 40.8,20 41.5,27 39,38 38.3,46', '38,8.5 41,23 41.5,29 38.7,39 38.1,46'),
 'white-dress-cat-31': ('38,8.5 40,24 38.5,35 38,47.5', '39,9 41,21 40.7,31 39,42 38.7,47'),
 'new-long-sport-top': ('29.5,8 34,31 33,42 30,60', '30,8.5 34,32 34,40 31,60'),
 'modest-swimwear-bk-16': ('44,19.5 42,27 42.4,34 40.7,42 38.4,55',),
 'uniform-catalog-h1': ('28,12.5 30.5,40 31,48 28.5,75 28.3,96',),
 'uniform-catalog-wt6': ('39,10 40.8,20 41,27 39.7,38 38.5,47.5', '39,10 41,20 41.7,30 40.2,38 39.3,47.5'),
 'uniform-catalog-wt5': ('37.5,10.5 39.5,25 39,35 38,49.5', '37.5,11 39.7,27 39.7,35 38.6,50.5'),
 'uniform-catalog-av1': ('26.5,14.5 30.5,43 30,58 27.7,80 27.7,96',),
 'new-long-scrub-top': ('31,8.5 33.7,25 34.7,36.5', '31.5,9 33,25 34,38'),
 'uniform-catalog-ww1': ('37.5,11 39.7,22 39.8,28', '39,11 39.7,22 38.9,28.5'),
 'uniform-catalog-x3': ('26,13.5 29,42 29,50 28.5,70 27.6,91',),
 'uniform-catalog-ww3': ('37.7,12.5 40,25 39.9,30 38.3,38 36.5,50', '39,12.5 39.7,24 39.7,30 38.5,38 37.3,49'),
 'new-coverall-buttoned': ('37.5,10 39.8,24 39.5,31 38,38 37.3,48.5', '38.5,10.5 39.7,24 39.5,33 38.3,40 37.4,48.5'),
 'uniform-catalog-cl2': ('38,11.5 39.3,20 38.9,30', '38.5,11 39.7,22 39.4,30'),
 'abaya-product-c-ab-07': ('37.5,8 38.3,20 38.6,30 38.2,40 38,49', '37.7,9 38.8,22 38.9,33 38.2,42 37.6,50'),
 'sportswear-prod-b3': ('40.5,22.5 42.5,31 42,37 40.3,46 38.6,55',)}
SHORT = 'new-skater-tee-dress new-maxi-tee-dress t-shirt-dress-c-dr-42 new-long-scrub-top uniform-catalog-ww1 uniform-catalog-cl2'.split()
def sleeve(m, pts, sg, cx, k, short):
    """the arm = everything outside the line; sg -1 is the left side of the photo"""
    H, W = m.shape; p = np.array(pts, np.float32) / 100; p[:, 0] = cx + sg * np.abs(cx - p[:, 0]) if sg > 0 else p[:, 0]
    far = 0 if sg < 0 else 1; q = np.vstack([p, [far, p[-1, 1]], [far, p[0, 1] - .03], [p[0, 0], p[0, 1] - .03]]) * [W, H]
    a = np.zeros_like(m); cv2.fillPoly(a, [q.astype(np.int32)], 255); a &= (m > 128).astype(np.uint8) * 255
    cs, _ = cv2.findContours(a, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); c = max(cs, key=cv2.contourArea); a[:] = 0; cv2.drawContours(a, [c], -1, 255, -1)
    c = cv2.approxPolyDP(c, 1.5, True)[:, 0]; ys = np.where(a.any(1))[0]; y0, y1 = ys[0], ys[-1]
    mid = lambda f: (lambda x: ((x[0] + x[-1]) / 2, x[-1] - x[0]))(np.where(a[int(y0 + f * (y1 - y0))])[0])
    f = np.linspace(.2, .85, 14); s = np.polyfit([y0 + t * (y1 - y0) for t in f], [mid(t)[0] for t in f], 1)[0]; ang = np.degrees(np.arctan(-s)); u = k * W
    ln = (y1 - y0) / np.cos(np.radians(ang)) / u; long = not short
    ln = ln if long else min(ln, 28); at = .58 if short else next((t for t in (.27, .32, .37, .42, .47, .52) if mid(t)[1] / u >= 9.5), .5); x, w = mid(at)
    return dict(P=[round(float(v), 3) for xy in c for v in (xy[0] / W, xy[1] / H)], a=round(float(ang), 1), c=[round(float(x / W), 4), round(float((y0 + at * (y1 - y0)) / H), 4)], w=round(float(w * np.cos(np.radians(ang)) / u), 1), l=round(float(ln), 1))
if __name__ == '__main__':
    a, G, z = load_js('sv2-geo.js'); V = G['v']; pk = {}
    for n, t in A.items():
        views = ['top' if n + '-top' in V else 'front', 'back']
        for v, line in zip(views, t):
            e = V[f'{n}-{v}']; g = e['ge']; f = R + G['f'].replace('#', str(e['p'])); pk.setdefault(f, open(f).read())
            d = pk[f][e['o']:e['o'] + e['n']]; d = d.split(',')[-1]
            import base64; i = cv2.imdecode(np.frombuffer(base64.b64decode(d + '==='), np.uint8), -1); m = i[..., 3]
            pts = [tuple(map(float, q.split(','))) for q in line.split()]
            for K, sg in (('L', -1), ('R', 1)):
                s = sleeve(m, pts, sg, g['cx'], g['k'], n in SHORT); k = K.lower(); g[K] = s['P']; g[k + 'c'] = s['c']; g[k + 'a'] = s['a']; g[k + 'w'] = s['w']; g[k + 'l'] = s['l']
            w = min(g['lw'], g['rw']) if abs(g['lw'] - g['rw']) > 1.2 else 0  # the same print size on both arms
            if w: g['lw'] = g['rw'] = w
            g['U'] = 1; print(f'{n}-{v}'[-30:], [g[x] for x in ('lc', 'la', 'lw', 'll', 'rc', 'ra', 'rw', 'rl')], len(g['L']))
    open(R + 'sv2-geo.js', 'w').write(a + json.dumps(G, separators=(',', ':')) + z)
