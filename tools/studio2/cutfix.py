"""Repairs cut-outs where the background remover also took away cloth (holes in a white dress, a missing reflective strip).
The photo still holds the colours under the holes, so only the transparency is put back. KEEP = real openings, by a point
inside each one (percent of the photo). New pictures go to the end of the pack.  python3 tools/studio2/cutfix.py [look]"""
import base64, json, os, sys
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from seam import load_js, R
FIX = '''e-commerce-appa-shirts-m13-back uniform-catalog-cn6-back abaya-product-c-ab-03-back abaya-product-c-ab-07-back abaya-product-c-ab-08-back blank-dress-pro-dr-39-front
moroccan-modest-mr4-front uniform-catalog-wt5-front white-dress-cat-25-back white-dress-cat-29-front white-dress-cat-39-back sportswear-prod-pajamas-u1-front sportswear-prod-t3-front
sportswear-prod-t4-front sportswear-prod-w10-front sportswear-prod-w2-front sportswear-prod-w8-front uniform-catalog-hk4-bottom uniform-catalog-rt1-front uniform-catalog-h2-front'''.split()
BIG = {'sportswear-prod-t3-front': .006, 'sportswear-prod-w2-front': .02, 'sportswear-prod-w8-front': .006, 'uniform-catalog-wt5-front': .001}  # holes larger than this part of the garment are real
GAP = 'uniform-catalog-h1-front uniform-catalog-av1-top uniform-catalog-av1-front uniform-catalog-x3-front'.split()  # dark jackets: light background left between arm and body
def cloth(i, m):
    """checked shirt: smudges left by the remover are covered with the same check from elsewhere on the shirt"""
    g = cv2.cvtColor(i[..., :3], cv2.COLOR_BGR2GRAY).astype(np.float32); d = np.abs(g - cv2.GaussianBlur(g, (0, 0), 2)); q = cv2.GaussianBlur(d, (0, 0), 3); H, W = m.shape
    bad = ((q < 3.2) & (cv2.erode(m, np.ones((41, 41))) > 200)).astype(np.uint8); bad = cv2.dilate(cv2.morphologyEx(bad, cv2.MORPH_OPEN, np.ones((3, 3))), np.ones((13, 13))); n, lab, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(bad, cv2.MORPH_CLOSE, np.ones((15, 15)))); o = i.copy(); f = i[..., :3].astype(np.float32); allbad = lab > 0
    for c in range(1, n):
        x, y, w, h, s = st[c]
        if s < 60: continue
        P = 26; X0, Y0, X1, Y1 = x - P, y - P, x + w + P, y + h + P; t = f[Y0:Y1, X0:X1]; good = ~allbad[Y0:Y1, X0:X1]; best = None
        for dy in range(-230, 231, 2):
            for dx in range(-230, 231, 2):
                a, b = Y0 + dy, X0 + dx
                if a < 0 or b < 0 or a + Y1 - Y0 > H or b + X1 - X0 > W or allbad[y + dy:y + dy + h, x + dx:x + dx + w][::4, ::4].any() or (m[a:a + Y1 - Y0:6, b:b + X1 - X0:6] < 250).any(): continue
                v = np.abs(f[a:a + Y1 - Y0:3, b:b + X1 - X0:3] - t[::3, ::3])[good[::3, ::3]].mean()
                if best is None or v < best[0]: best = (v, dy, dx)
        if not best: print('no patch', x, y); continue
        k = cv2.GaussianBlur((lab[Y0:Y1, X0:X1] == c).astype(np.float32), (0, 0), 2.5)[..., None]; r = f[Y0 + best[1]:Y1 + best[1], X0 + best[2]:X1 + best[2]]
        cur = o[Y0:Y1, X0:X1, :3].astype(np.float32); o[Y0:Y1, X0:X1, :3] = np.clip(r * k + cur * (1 - k), 0, 255).astype(np.uint8)
    print('smudges', n - 1); return o
def fix(k, i):
    if k in GAP:
        m = i[..., 3]; g = cv2.cvtColor(i[..., :3], cv2.COLOR_BGR2GRAY); n, lab, st, _ = cv2.connectedComponentsWithStats(((g > 170) & (m > 60)).astype(np.uint8)); f = np.zeros_like(m); ar = (m > 128).sum()
        for q in range(1, n):
            if st[q][4] > .002 * ar: f[lab == q] = 255
        f = cv2.dilate(f, np.ones((5, 5))); i = i.copy(); i[..., 3] = np.minimum(m, 255 - cv2.GaussianBlur(f, (0, 0), .8)); return i, f
    m = i[..., 3].copy(); H, W = m.shape; ar = (m > 128).sum(); n, lab, st, _ = cv2.connectedComponentsWithStats((m < 250).astype(np.uint8), connectivity=8); f = np.zeros_like(m)
    for q in range(1, n):
        x, y, w, h, s = st[q]
        if x <= 0 or y <= 0 or x + w >= W or y + h >= H or s > BIG.get(k, 1) * ar and not (k == 'sportswear-prod-t3-front' and x < .5 * W): continue
        f[lab == q] = 255
    if k == 'uniform-catalog-wt5-front':  # a slit down the right trouser leg, open at the top
        r = np.zeros_like(m); r[int(.515 * H):, int(.54 * W):] = 255; solid = np.where(m > 128, 255, 0).astype(np.uint8)
        c = cv2.morphologyEx(solid, cv2.MORPH_CLOSE, np.ones((1, 61), np.uint8)); u = cv2.morphologyEx(solid, cv2.MORPH_CLOSE, np.ones((41, 1), np.uint8)); u[int(.56 * H):] = 0; u[:, int(.605 * W):] = 0; c |= u; r[int(.47 * H):int(.515 * H), int(.56 * W):] = 255; f |= c & r & (m < 250).astype(np.uint8) * 255
    i = i.copy(); i[..., 3] = np.maximum(m, f)
    if k == 'e-commerce-appa-shirts-m13-back': i = cloth(i, i[..., 3])
    return i, f
if __name__ == '__main__':
    a, G, z = load_js('sv2-geo.js'); V = G['v']; T = []
    only = [x for x in sys.argv[1:] if x != 'look']
    for k in only or FIX + [k for k in GAP if k in V]:
        e = V[k]; pf = R + G['f'].replace('#', str(e['p'])); s = open(pf).read(); d = s[e['o']:e['o'] + e['n']]; h, d = d.split('base64,'); i = cv2.imdecode(np.frombuffer(base64.b64decode(d.strip()), np.uint8), -1); j, f = fix(k, i)
        if 'look' in sys.argv:
            q = j[..., 3:] / 255.; x = (j[..., :3] * q + np.array([40, 150, 40]) * (1 - q)).astype(np.uint8); ys, xs = np.where(j[..., 3] > 60); x = x[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; g = min(470 / x.shape[1], 660 / x.shape[0]); x = cv2.resize(x, None, fx=g, fy=g, interpolation=cv2.INTER_AREA)
            t = np.full((680, 480, 3), 255, np.uint8); t[16:16 + x.shape[0], :x.shape[1]] = x; cv2.putText(t, k, (2, 12), 0, .42, (0, 0, 0), 1); T.append(t); continue
        if not f.any(): continue
        from PIL import Image; import io; b = io.BytesIO(); Image.fromarray(cv2.cvtColor(j, cv2.COLOR_BGRA2RGBA)).save(b, 'WEBP', quality=80, method=6, exact=True); t = h + 'base64,' + base64.b64encode(b.getvalue()).decode()
        # same place when it fits, else the end of the pack
        if len(t) <= e['n']: open(pf, 'w').write(s[:e['o']] + t.ljust(e['n']) + s[e['o'] + e['n']:])
        else: open(pf, 'w').write(s + '\n' + t); e['o'] = len(s) + 1; e['n'] = len(t)
        print(k, len(d), len(t))
    if T:
        for q in range(0, len(T), 8): X = T[q:q + 8] + [T[0] * 0] * (8 - len(T[q:q + 8])); cv2.imwrite(f'/tmp/w2/F{q // 8}.png', np.vstack([np.hstack(X[:4]), np.hstack(X[4:])]))
    else: open(R + 'sv2-geo.js', 'w').write(a + json.dumps(G, separators=(',', ':')) + z)
