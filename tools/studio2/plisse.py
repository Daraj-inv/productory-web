"""New photos of the plisse abaya (STUDIO 21, photos 23 and 24): cut out, put in the place of the old ones, same length.  plisse.py look | write
Run arms.py after writing (the sleeve lines are there)."""
import base64, io, json, os, sys
import cv2, numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from seam import load_js, R
S = '/mnt/project-files/photos/studio-sets/21/'; a, G, z = load_js('sv2-geo.js'); V = G['v']
for v, f in (('front', '23_plisse_abaya_front'), ('back', '24_plisse_abaya_back')):
    e = V['abaya-product-c-ab-07-' + v]; pf = R + G['f'].replace('#', str(e['p'])); s = open(pf).read(); h, d = s[e['o']:e['o'] + e['n']].split('base64,'); o = cv2.imdecode(np.frombuffer(base64.b64decode(d.strip()), np.uint8), -1); H, W = o.shape[:2]
    x = cv2.imread(S + f + '.jpg').astype(np.float32); bg = np.concatenate([x[:30].reshape(-1, 3), x[:, :30].reshape(-1, 3), x[:, -30:].reshape(-1, 3)]).mean(0)
    b = x[..., 0] - x[..., 2]; m = 1 - np.clip((b - 7) / (bg[0] - bg[2] - 13), 0, 1); solid = (m > .5).astype(np.uint8); solid = cv2.morphologyEx(solid, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); n, lab, st, _ = cv2.connectedComponentsWithStats(solid); big = (lab == 1 + st[1:, 4].argmax()).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(1 - big, connectivity=4); out = np.zeros_like(big)
    for q in range(1, n):
        if st[q][0] == 0 or st[q][4] > 1500: out[lab == q] = 1
    ins = cv2.erode(1 - out, np.ones((7, 7), np.uint8)); near = cv2.dilate(big, np.ones((5, 5), np.uint8)); m = np.where(ins > 0, 1, m * near)
    y = np.clip((x - bg * (1 - m[..., None])) / np.maximum(m[..., None], .25), 0, 255); g = cv2.erode(1 - out, np.ones((9, 9), np.uint8)); core = cv2.GaussianBlur(y * g[..., None], (0, 0), 5) / np.maximum(cv2.GaussianBlur(g.astype(np.float32), (0, 0), 5), .01)[..., None]; y = np.where((g > 0)[..., None], y, core)  # the rim takes the colour of the cloth beside it
    t = y.mean(2, keepdims=True); y = t + (y - t) * .35  # clean white
    ys, xs = np.where(m > .5); y0, y1, cx = ys.min(), ys.max(), (np.percentile(xs[ys < ys.min() + .06 * np.ptp(ys)], 1) + np.percentile(xs[ys < ys.min() + .06 * np.ptp(ys)], 99)) / 2; k = (e['ge']['y'][1] - e['ge']['y'][0]) * H / (y1 - y0); M = np.float32([[k, 0, e['ge']['cx'] * W - k * cx], [0, k, e['ge']['y'][0] * H - k * y0]])
    c = np.dstack([y * m[..., None], m * 255]).astype(np.float32)
    if k < 1: c = cv2.GaussianBlur(c, (0, 0), .45 / k)
    c = cv2.warpAffine(c, M, (W, H), flags=cv2.INTER_CUBIC); al = np.clip(c[..., 3:], 0, 255); c = np.dstack([np.clip(c[..., :3] / np.maximum(al / 255, .05), 0, 255), al]).astype(np.uint8)
    print(v, W, H, 'scale', round(k, 3), 'x', (c[..., 3] > 128).any(0).nonzero()[0][[0, -1]] / W)
    if 'write' in sys.argv:
        q = io.BytesIO(); Image.fromarray(cv2.cvtColor(c, cv2.COLOR_BGRA2RGBA)).save(q, 'WEBP', quality=82, method=6, exact=True); t = h + 'base64,' + base64.b64encode(q.getvalue()).decode(); assert len(t) <= e['n']; open(pf, 'w').write(s[:e['o']] + t.ljust(e['n']) + s[e['o'] + e['n']:]); print(len(d), len(t))  # same place: a pack may hold a name only once
    else:
        q = c[..., 3:] / 255.; cv2.imwrite(f'/tmp/w2/pl/{v}.png', np.hstack([(i[..., :3] * (i[..., 3:] / 255.) + np.array([60, 90, 200]) * (1 - i[..., 3:] / 255.)).astype(np.uint8) for i in (o, c)]))
if 'write' in sys.argv: open(R + 'sv2-geo.js', 'w').write(a + json.dumps(G, separators=(',', ':')) + z)
