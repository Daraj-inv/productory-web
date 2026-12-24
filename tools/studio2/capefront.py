"""Front of the cape abaya: photo AX_02F of set STUDIO 9 without its gold trim and tassels (Mohamed: a bisht is for men only).
The cloth beside them is carried on smoothly over the trim, up to the front edge -> /tmp/ax9/cape_front.png (used by newprods.py)"""
import cv2, numpy as np
im = cv2.imread('/tmp/ax9/stitch_modern_abaya_catalogue_photoshoot/ax_02f_bisht_abaya/screen.jpeg'); H, W = im.shape[:2]
b = cv2.cvtColor(im, cv2.COLOR_BGR2LAB)[..., 2].astype(int) - 128
g = cv2.morphologyEx(cv2.morphologyEx((b > 7).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))), cv2.MORPH_CLOSE, np.ones((9, 9)))
c, l, st, _ = cv2.connectedComponentsWithStats(g); g = np.isin(l, [i for i in range(1, c) if st[i, 4] > 1000]).astype(np.uint8)
hole = np.zeros((H, W), np.uint8); inner = {}
for side in (-1, 1):   # the opening between the two front edges, the edges made smooth
    q = g.copy(); q[:, W // 2 if side < 0 else 0:W if side < 0 else W // 2] = 0; e = []
    for y in range(60, 520):
        if y < 390: x = np.where(q[max(y, 63)])[0]; e.append(x.max() + 1.2 if side < 0 else x.min() - 1.2)
        else: t = (y - 390) / 117; e.append(499.5 + 10.5 * t if side < 0 else 525 - 8 * t)
    e = np.float32(e); e[310:400] = np.interp(np.arange(310, 400), [309, 400], [e[309], e[400]])   # past the cord
    inner[side] = np.convolve(np.pad(np.float32(e), 9, 'edge'), np.ones(19) / 19, 'valid')
X = np.arange(W); fill = np.zeros((H, W), bool); al = np.zeros((H, W), np.float32)
near = cv2.dilate(g, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))) > 0
for y in range(60, 520):
    a, z = inner[-1][y - 60], inner[1][y - 60]; hole[y, (X > a) & (X < z)] = 1
    al[y] = np.where(X < W // 2, np.clip(a - X + .5, 0, 1), np.clip(X - z + .5, 0, 1)); s = near[y].copy()
    if 250 < y < 507: t = min(1, (y - 250) / 136); t = t * t * (3 - 2 * t); e = np.where(g[min(y, 385)])[0]; s |= (X > e.min() - 3 - t * (e.min() - 465)) & (X < e.max() + 3 + t * (550 - e.max()))   # the shadows beside the trim and the tassels
    fill[y] = s & (hole[y] == 0)
fill &= (g > 0) | (b > -3)
back = cv2.dilate(((b < -4) & ~fill & (hole == 0)).astype(np.uint8), np.ones((7, 7))) * (cv2.GaussianBlur((b < -4).astype(np.float32), (0, 0), 4) > .3) > 0; F = im.astype(np.float32); ok = ~fill & (hole == 0) & ~back; y0, y1, x0, x1 = 55, 525, 430, 590
u = F[y0:y1, x0:x1].copy(); f = fill[y0:y1, x0:x1]; w = (ok | fill)[y0:y1, x0:x1].astype(np.float32); u[f] = np.median(F[ok & (hole == 0)][::97], 0); N = lambda z: (np.pad(z, [(1, 0), (0, 0)] + [(0, 0)] * (z.ndim - 2))[:-1], np.pad(z, [(0, 1), (0, 0)] + [(0, 0)] * (z.ndim - 2))[1:], np.pad(z, [(0, 0), (1, 0)] + [(0, 0)] * (z.ndim - 2))[:, :-1], np.pad(z, [(0, 0), (0, 1)] + [(0, 0)] * (z.ndim - 2))[:, 1:])
WN = N(w); S = sum(WN) + 1e-6
for _ in range(6000):
    v = sum(a * k[..., None] for a, k in zip(N(u), WN)) / S[..., None]; u[f] = v[f]
for r in range(300, 507):   # the folds below the tassels run on upwards
    t = (r - 300) / 207; t = t * t * (3 - 2 * t); q = r - y0; row = F[508:513].mean(0)
    for side in (-1, 1): x = np.arange(x0, 512) if side < 0 else np.arange(512, x1); src = np.clip(np.round(x + inner[side][452] - inner[side][r - 60]), x0, inner[-1][452] - 3 if side < 0 else x1).astype(int) if side < 0 else np.clip(np.round(x + inner[1][452] - inner[1][r - 60]), inner[1][452] + 3, x1).astype(int); k = f[q, x - x0]; u[q, x[k] - x0] = u[q, x[k] - x0] * (1 - t) + cv2.blur(row[None].astype(np.float32), (3, 1))[0][src[k]] * t
yy, xx = np.mgrid[y0:y1, x0:x1]; d = np.minimum(abs(xx - inner[-1][np.clip(yy - 60, 0, 459)]), abs(xx - inner[1][np.clip(yy - 60, 0, 459)])); n = np.random.default_rng(1).normal(0, 1.2, f.shape)
shade = 1 - .10 * np.exp(-(d / 1.6) ** 2) - .035 * np.exp(-((d - 7) / 1.) ** 2)   # the edge and its stitch line
P = u * shade[..., None] + n[..., None]; o = F.copy(); A = al[y0:y1, x0:x1][..., None]; dark = cv2.inpaint(im, (((near) | (al > 0)) & (abs(X[None] - 512) < 60) & (hole > 0) & near).astype(np.uint8), 3, cv2.INPAINT_TELEA).astype(np.float32)[y0:y1, x0:x1]
Z = o[y0:y1, x0:x1]; h = hole[y0:y1, x0:x1] > 0; Z[h] = dark[h]; Z[f] = (P * A + cv2.blur(dark, (5, 1)) * (1 - A))[f]
L = cv2.cvtColor(o.clip(0, 255).astype(np.uint8), cv2.COLOR_BGR2LAB); m = (cv2.dilate(g, np.ones((15, 15))) > 0) & (L[..., 2] > 130); L[..., 1:][m] = (128, 129); o = cv2.cvtColor(L, cv2.COLOR_LAB2BGR)   # no gold left at the edge
for y in range(388, 507):   # rests of the cords in the opening
    a, z = inner[-1][y - 60], inner[1][y - 60]; x = np.arange(int(np.ceil(a)), int(z) + 1); t = (y - 388) / 118; c = np.median(o[375:385, 508:516].reshape(-1, 3), 0) * (1 - t) + np.median(o[509:514, 511:515].reshape(-1, 3), 0) * t; o[y, x] = c * (.93 + .07 * np.clip(np.minimum(x - a, z - x) / 3, 0, 1))[:, None]
m = np.zeros((H, W), np.float32)
for y in range(66, 512): e = min(y - 60, 459); m[y] = np.clip(1.6 - np.minimum(abs(X - inner[-1][e]), abs(X - inner[1][e])), 0, 1)
o = (o * (1 - m[..., None]) + cv2.GaussianBlur(o, (5, 5), 1.) * m[..., None]).astype(np.uint8)
cv2.imwrite('/tmp/ax9/cape_front.png', o)
