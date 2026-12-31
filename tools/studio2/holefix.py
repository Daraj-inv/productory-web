"""31 Dec 2026: cut-outs with a wrong hole (filled) or with backdrop left inside a strap (cleared). python3 holefix.py [look]"""
import sys, os, base64, io, json, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from seam import load_js, R
from PIL import Image
FILL = ['productory-mobi-mobile-26-front']
CLEAR = ['productory-mobi-mobile-27-front', 'bags-catalogue-bags-11-front', 'bags-catalogue-bags-09-front']
a, G, z = load_js('sv2-geo.js'); V = G['v']; T = []
for k in FILL + CLEAR:
    e = V[k]; pf = R + G['f'].replace('#', str(e['p'])); s = open(pf).read(); h, d = s[e['o']:e['o'] + e['n']].split('base64,'); i = cv2.imdecode(np.frombuffer(base64.b64decode(d.strip()), np.uint8), -1); A = i[..., 3]; o = i.copy()
    if k in FILL:
        n, l, st, _ = cv2.connectedComponentsWithStats((A < 200).astype(np.uint8)); H, W = A.shape
        for c in range(1, n):
            x, y, w, hh, q = st[c]
            if x > 0 and y > 0 and x + w < W and y + hh < H and q > 200:
                m = cv2.dilate((l == c).astype(np.uint8), np.ones((9, 9))); ring = cv2.dilate(m, np.ones((15, 15))) & (1 - m) & (A > 240).astype(np.uint8); yy, xx = np.where(ring); M = np.c_[xx, yy, np.ones(len(xx))]; Y, X = np.where(m)
                for ch in range(3): co = np.linalg.lstsq(M, o[yy, xx, ch].astype(float), rcond=None)[0]; o[Y, X, ch] = np.clip(np.c_[X, Y, np.ones(len(X))] @ co, 225, 250)
                o[..., 3][m > 0] = 255; b = cv2.GaussianBlur(o[..., :3], (0, 0), 2); e2 = cv2.dilate(m, np.ones((7, 7))) - cv2.erode(m, np.ones((7, 7))); o[..., :3][e2 > 0] = b[e2 > 0]
    else:
        f = i.astype(np.int32); warm = (f[..., 2] - f[..., 0] > (5 if '44' not in k else -99)) & (A > 60) & (cv2.blur(np.abs(cv2.Laplacian(cv2.cvtColor(i[..., :3], cv2.COLOR_BGR2GRAY), cv2.CV_32F)), (5, 5)) < 6)
        if '44' in k: warm = np.zeros(A.shape, bool)
        m = cv2.morphologyEx(warm.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5))); n, l, st, _ = cv2.connectedComponentsWithStats(m); print(k, [tuple(st[c]) for c in range(1, n) if st[c, 4] > 400])
        m = np.isin(l, [c for c in range(1, n) if st[c, 4] > 400]); m = cv2.dilate(m.astype(np.uint8), np.ones((5, 5))); o[..., 3] = np.minimum(A, 255 - cv2.GaussianBlur(m * 255, (0, 0), 1))
    if 'look' in sys.argv: q = o[..., 3:] / 255.; T.append(cv2.resize((o[..., :3] * q + np.array([200, 120, 255]) * (1 - q)).astype(np.uint8), (500, 500))); continue
    if (o == i).all(): continue
    b = io.BytesIO(); Image.fromarray(cv2.cvtColor(o, cv2.COLOR_BGRA2RGBA)).save(b, 'WEBP', quality=85, method=6, exact=True); t = h + 'base64,' + base64.b64encode(b.getvalue()).decode()
    if len(t) <= e['n']: open(pf, 'w').write(s[:e['o']] + t.ljust(e['n']) + s[e['o'] + e['n']:])
    else: open(pf, 'w').write(s + '\n' + t); e['o'] = len(s) + 1; e['n'] = len(t)
if T: cv2.imwrite('/tmp/w3/x.png', np.hstack(T))
else: open(R + 'sv2-geo.js', 'w').write(a + json.dumps(G, separators=(',', ':')) + z)
