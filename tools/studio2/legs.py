"""Trousers and sets, from the outlines of the product photos in photos/p-NN.txt. Run after geo.py, seam.py and hoodparts.py:
 lg  1 when the photo shows two separate legs (a skirt or a bikini has none)
 Q.h the hood of a burkini top, so it can have its own colour and pattern
 pl  for the "Full set" photo: where the top and the lower piece sit in it (x, y, scale), so the studio can put the two
     designed pieces together exactly like the photo.  python3 legs.py [sheet]"""
import json, os, re, sys, base64
import cv2, numpy as np
from scipy.optimize import minimize
R = '/home/user/productory-web/'
def load(f):
    s = open(R + f).read(); i = s.index('=', s.index('window.')) + 1; i += len(s[i:]) - len(s[i:].lstrip()); D, n = json.JSONDecoder().raw_decode(s[i:]); return s[:i], D, s[i + n:]
def dump(f, a, D, z): open(R + f, 'w').write(a + json.dumps(D, separators=(',', ':'), ensure_ascii=False) + z)
packs = {}
def photo(k):
    q = V[k]; p = G['f'].replace('#', str(q['p']))
    if p not in packs: packs[p] = open(R + p).read()
    s = packs[p][q['o']:q['o'] + q['n']]; return cv2.imdecode(np.frombuffer(base64.b64decode(s[s.index(',') + 1:].strip()), np.uint8), -1)
def legs(m):
    ys = np.where(m.any(1))[0]; n = 0; H = len(ys); W = max(np.ptp(np.where(m[y])[0]) + 1 for y in ys)
    for y in ys:
        x = np.where(m[y])[0]; l, r = x[0], x[-1]; w = r - l; mid = m[y, l + int(w * .2):l + int(w * .8) + 1]; n += (~mid).sum() > 2 and w > W * .2
    return n > .12 * H
NECK = {"b18": .3, "b20": .3, "b7": .3, "b13": .29}   # the narrowest row is the face opening here, so the neck was read off the photo
NOHOOD = ("b14", "b2-2", "b11")
def hood(m, ge, at=None):
    """the neck is the narrowest row between the head and the shoulders"""
    H, W = m.shape; ys = np.where(m.any(1))[0]; y0 = ys[0]; h = np.ptp(ys); cx = ge['cx'] * W; w = [np.ptp(np.where(m[y])[0]) if m[y].any() else 0 for y in range(H)]
    a, b = y0 + int(h * .1), y0 + int(h * .42); hd = max(w[y0:y0 + int(h * .16)]); sh = next((y for y in range(a, b) if w[y] > hd * 1.45), b); y = min(range(a, max(sh, a + 1)), key=lambda q: w[q] + abs(q - a) * .02); y = int(at * H) if at else y; hd = max(hd, w[y] * .8); r = w[y] / 2 * 1.02
    return [[round(float(v), 4) for p in [(cx - hd, 0), (cx - hd, y - r * .1)] + [(cx + r * np.cos(t), y + r * .38 * np.sin(t)) for t in np.linspace(np.pi, 0, 11)] + [(cx + hd, y - r * .1), (cx + hd, 0)] for v in (p[0] / W, p[1] / H)]]
def place(F, T, B):
    k = 200 / F.shape[1]; S = lambda m: cv2.resize(m.astype(np.float32), None, fx=k, fy=k, interpolation=cv2.INTER_AREA); f, t, b = S(F), S(T), S(B); H, W = f.shape
    bb = lambda m: (lambda y, x: (x.min(), y.min(), x.max(), y.max()))(*np.where(m > .5)); fb, tb, bo = bb(f), bb(t), bb(b)
    def warp(m, p): s, x, y = p; return cv2.warpAffine(m, np.float32([[s, 0, x], [0, s, y]]), (W, H))
    fy, fx = fb[3] - fb[1], fb[2] - fb[0]; best = None
    for r in (.3, .35, .45, .55, .65, .75, .85, .95):   # the share of the height that the top covers
        st = min(fx / (tb[2] - tb[0]), r * fy / (tb[3] - tb[1]) * 1.02); s2 = min(fx / (bo[2] - bo[0]), max(.3, 1.12 - r) * fy / (bo[3] - bo[1])); mx = (fb[0] + fb[2]) / 2
        p0 = np.array([st, mx - st * (tb[0] + tb[2]) / 2, fb[1] - st * tb[1], s2, mx - s2 * (bo[0] + bo[2]) / 2, fb[3] - s2 * bo[3]])
        c = lambda p: float(np.abs(np.maximum(warp(t, p[:3]), warp(b, p[3:])) - f).sum() / f.sum()) + (5 if min(p[0], p[3]) < .1 else 0)
        q = minimize(c, p0, method='Nelder-Mead', options=dict(maxiter=900, initial_simplex=np.vstack([p0] + [p0 + d for d in np.diag([.08, 5, 5, .08, 5, 5])])))
        if best is None or q.fun < best.fun: best = q
    p = best.x; o = [p[0], p[1] / W, p[2] / H, p[3], p[4] / W, p[5] / H]; return round(best.fun, 3), [round(float(v), 4) for v in o]
def beside(F, T, B):
    """a set laid out side by side: two separate pieces in the photo, the top on the left"""
    n, _, S, _ = cv2.connectedComponentsWithStats(F.astype(np.uint8)); S = sorted((q for q in S[1:] if q[4] > F.sum() * .15), key=lambda q: q[0])
    if len(S) != 2 or S[0][0] + S[0][2] > S[1][0]: return None
    o = []; H, W = F.shape
    for q, m in zip(S, (T, B)):
        y, x = np.where(m); s = q[3] / (np.ptp(y) + 1); o += [round(float(v), 4) for v in (s, (q[0] + q[2] / 2 - s * (x.min() + x.max()) / 2) / W, (q[1] - s * y.min()) / H)]
    return 0, o
if __name__ == '__main__':
    _, D, _ = load('sv2-data.js'); a, G, z = load('sv2-geo.js'); V = G['v']
    for c in D['cats']:
        for s in c['subs']:
            for i in s['items']:
                v = i['v']; low = 'bottom' if v.get('bottom') else 'front' if i['t'] == 'bottom' else None
                if not low: continue
                m = photo(f"{i['id']}-{low}")[..., 3] > 128; g = V[f"{i['id']}-{low}"].setdefault('ge', {}); g.pop('lg', None)
                if (legs(m) or re.search('loose burkini|kaftan style burkini|relaxed burkini|jersey lounge set|wide leg yoga pants|modest pajama set', i['n'], re.I)) and not re.search('skirt|bikini|swimsuit|tankini', i['n'].replace('Burkini with skirt', '').replace('Burkini with swim skirt', ''), re.I): g['lg'] = 1
                if v.get('top') and v.get('bottom'):
                    T = photo(i['id'] + '-top')[..., 3] > 128; gt = V[i['id'] + '-top'].get('ge', {}); F = photo(i['id'] + '-front')[..., 3] > 128
                    if 'burkini' in i['n'].lower() and gt.get('k') and T[:120, 440:560].any():
                        c = i['id'].split('-prod-')[-1]; gt.pop('Q', None)
                        if c not in NOHOOD: gt['Q'] = {'h': hood(T, gt, NECK.get(c))}
                    e, p = beside(F, T, m) or place(F, T, m); gf = V[i['id'] + '-front'].setdefault('ge', {}); gf.pop('pl', None)
                    low = p[5] + p[3] * np.where(m.any(1))[0][-1] / len(m)
                    if low > .96: q = .9 / (low - .05); p = [round(v, 4) for v in (p[0] * q, .5 - q * (.5 - p[1]), .05 - q * (.05 - p[2]), p[3] * q, .5 - q * (.5 - p[4]), .05 - q * (.05 - p[5]))]   # the pieces are longer than in the photo
                    if e < .2: gf['pl'] = p
                    print(i['id'], i['n'], 'legs' if g.get('lg') else '-', e, flush=True)
                else: print(i['id'], i['n'], 'legs' if g.get('lg') else '-')
    # swim dress burkini: the sleeves touch the skirt, so their outline was drawn on the photo
    g = V['sportswear-prod-b5-top']['ge']; P = [(0, .26), (.358, .26), (.358, .315), (.384, .41), (.392, .458), (.396, .545), (.375, .625), (.339, .748), (0, .748)]; c = g['cx']
    g.update(L=[q for p in P for q in p], R=[q for x, y in P for q in (round(2 * c - x, 4), y)], la=9, ra=-9, lc=[.355, .47], rc=[round(2 * c - .355, 4), .47], lw=18, rw=18, ll=88, rl=88)
    dump('sv2-geo.js', a, G, z)
