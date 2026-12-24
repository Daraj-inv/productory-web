"""Colour by part for hoodies: hood, front pocket, cuffs + bottom band and drawstrings of every hoodie photo.
hoodparts.txt holds hand-placed points in % of the photo (H hood edge, B bottom band seam, C cuff seam, P pocket, T drawstring: width, then its middle line, A sleeve seam + inner arm);
here each line is pulled onto the real seam in the photo and saved as ge.Q in sv2-geo.js / sv2-worn.js.
Run after seam.py and samescale.py:  python3 tools/studio2/hoodparts.py [sheet]"""
import sys, os, hashlib, json
import cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from seam import load_js, pic, R
def read():
    D = {}; k = None
    for l in open(R + 'tools/studio2/hoodparts.txt'):
        t = l.split()
        if not t: continue
        if t[0] in 'AHBCPT' and len(t) > 1: D[k].append((t[0], np.array([[float(v) / 100 for v in q.split(',')] for q in t[1:]])))
        else: k = t[0]; D[k] = []
    return D
def maps(im, m):
    """line: thin dark seam; step: light cloth above, shadow below (the edge of the hood)"""
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32); med = float(np.median(g[m > 128])); g[m < 128] = med; b = cv2.GaussianBlur(g, (0, 0), 12); s = cv2.GaussianBlur(g - b, (0, 0), 1.0); s[m < 60] = -14
    return s
def snap(s, P, kind, r):
    """move the line onto the seam: best path within r pixels of the hand-placed points"""
    H, W = s.shape; Q = P * [W, H]; d = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]; n = max(12, int(d[-1] / 4)); u = np.linspace(0, d[-1], n); X = np.interp(u, d, Q[:, 0]); Y = np.interp(u, d, Q[:, 1])
    k = min(n // 2 * 2 - 1, 9); ker = np.hanning(k + 2)[1:-1]; ker /= ker.sum()
    for A in (X, Y): e = np.convolve(np.pad(A, k // 2, mode='reflect', reflect_type='odd'), ker, 'valid'); A[1:-1] = e[1:-1]
    T = np.stack([np.gradient(X), np.gradient(Y)], 1); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-6; N = np.stack([-T[:, 1], T[:, 0]], 1)   # to the right of the direction = down for left-to-right lines
    o = np.arange(-r, r + .1, .5); at = lambda e: cv2.remap(s, (X[:, None] + N[:, :1] * (o + e)).astype(np.float32), (Y[:, None] + N[:, 1:] * (o + e)).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    c = at(0) - .5 * at(-3.) - .5 * at(3.) if kind != 'H' else (at(1.5) - at(-1.5)) * 1.0 + .35 * at(1.)
    c = np.clip(c, -14, 14) + .12 * np.abs(o) * (10 / r); D = c.copy(); B = np.zeros(c.shape, int)
    for i in range(1, n):
        q = np.stack([np.r_[1e9, D[i - 1, :-1]] + 1.6, D[i - 1], np.r_[D[i - 1, 1:], 1e9] + 1.6]); B[i] = q.argmin(0) - 1; D[i] += q.min(0)
    j = int(D[-1].argmin()); J = [j]
    for i in range(n - 1, 0, -1): j += B[i, j]; J.append(j)
    J = o[np.array(J[::-1])]; J = np.convolve(np.pad(J, 2, mode='edge'), np.ones(5) / 5, 'valid'); return np.stack([X, Y], 1) + N * J[:, None]
def simp(p, e=.7): return cv2.approxPolyDP(np.float32(p).reshape(-1, 1, 2), e, False)[:, 0]
def cut(im, m, L, ge, dress, small=False):   # small: a whole person, the garment is a third of the photo
    H, W = m.shape; s = maps(im, m); r = W * .009; Q = {'h': [], 'p': [], 'r': [], 's': []}; out = lambda p: [round(float(v) / b, 4) for q in p for v, b in ((q[0], W), (q[1], H))]
    for k, P in L:
        if k == 'H':
            p = simp(snap(s, P, 'H', r)); a, b = p[0], p[-1]; w = W * .09; Q['h'].append(out(np.vstack([[[a[0] - w, 0], [a[0] - w, a[1] - H * .022], [a[0] - W * .012, a[1] - H * .001]], p, [[b[0] + W * .012, b[1] - H * .001], [b[0] + w, b[1] - H * .022], [b[0] + w, 0]]])))
        elif k == 'A':
            p = simp(snap(s, P, 'A', r * .8)); a, b = p[0], p[-1]; sg = -1 if P[0, 0] < .5 else 1; far = W * (.5 + sg * .55); t = min(a[1], p[1, 1]) - H * .05
            ge['L' if sg < 0 else 'R'] = out(np.vstack([[[a[0] + (a[0] - p[1, 0]) * .3, t]], p, [[b[0], b[1] + H * .16], [far, b[1] + H * .16], [far, t]]]))
        elif k in 'BC':
            p = simp(snap(s, P, 'B', r)); a, b = p[0], p[-1]; h = H * .16; i = W * (.002 if dress or small else .02); o = W * .025; wa, wb = (W * .003, W * .003) if k == 'B' else (o, i) if P[0, 0] < .5 else (i, o)
            Q['r'].append(out(np.vstack([[[a[0] - wa, a[1]]], p, [[b[0] + wb, b[1]], [b[0] + wb, b[1] + h], [a[0] - wa, a[1] + h]]])))
        elif k == 'P':
            q = []; n = len(P)
            for i in range(n):
                g = P[[i, (i + 1) % n]]; q.append(simp(snap(s, g, 'P', r * .7)) if not small and np.hypot(*((g[1] - g[0]) * [W, H])) > 30 else g * [W, H])
            Q['p'].append(out(np.vstack(q)))
        else:
            w = P[0, 0] * W / 2; c = P[1:] * [W, H]; y = np.linspace(c[0, 1], c[-1, 1], 24); z = np.stack([np.interp(y, c[:, 1], c[:, 0]), y], 1); z[1:-1] = (z[:-2] + 2 * z[1:-1] + z[2:]) / 4; z = simp(z, .25)
            Q['s'].append(out(np.vstack([z - [w, 0], (z + [w, 0])[::-1]])))
    return {k: v for k, v in Q.items() if v}
K = {'w3-front': .0073, 'w3-back': .0092, 'dr-05-back': .0074}   # size of one cm, where the measured one made the print areas wider than the body
def scale(g, q):
    for k in ('lw', 'll', 'rw', 'rl', 'd', 'p'):
        if g.get(k): g[k] = round(g[k] / q, 1)
    g['k'] = round(g['k'] * q, 5)
def arms(m, L, g):
    """middle, angle, width and length of long sleeves, from the hand-placed inner arm line"""
    H, W = m.shape
    for P in [p for k, p in L if k == 'A']:
        c = 'l' if P[0, 0] < .5 else 'r'; y0, y1 = P[2, 1], P[-1, 1]; M = []
        for t in (.25, .6):
            y = y0 + (y1 - y0) * t; x = np.interp(y, P[1:, 1], P[1:, 0]); r = np.where(m[int(y * H)] > 128)[0] / W; r = r.min() if c == 'l' else r.max(); M.append(((x + r) / 2, y, abs(x - r)))
        g[c + 'c'] = [round(M[0][0], 4), round(M[0][1], 4)]; g[c + 'a'] = round(float(np.degrees(np.arctan2((M[0][0] - M[1][0]) * W, (M[1][1] - M[0][1]) * H))), 1); g[c + 'w'] = round(M[0][2] / g['k'], 1); g[c + 'l'] = max(40, round((y1 - y0) * H / W / g['k'], 1))
DR = lambda k: k[:2] in ('dr', 'w3', 'w7', 'w8') or k[:5] == 'wg_09'   # long body beside the cuffs
SC = {'h': (60, 90, 200), 'p': (40, 170, 230), 'r': (90, 60, 40), 's': (30, 30, 200), 'sl': (200, 160, 90)}
def show(im, m, ge):
    H, W = m.shape; o = im.astype(np.float32); lab = np.zeros((H, W, 3), np.float32) + (150, 190, 120)
    def f(P, c): cv2.fillPoly(lab, [np.int32(np.array(P).reshape(-1, 2) * [W, H] * 8)], c, cv2.LINE_AA, 3)
    for K in 'LR':
        if ge.get(K): f(ge[K], SC['sl'])
    for k in 'rhps':
        for P in ge['Q'].get(k, []): f(P, SC[k])
    a = (m[..., None] / 255.); return (o * (1 - a) + a * o * lab / 235.).clip(0, 255).astype(np.uint8)
def main(sheet, only=''):
    D = read(); a, G, z = load_js('sv2-geo.js'); V = G['v']; a2, W_, z2 = load_js('sv2-worn.js'); S = []; cache = {}; n = 0
    full = lambda k: ('blank-dress-pro-' if k[:2] == 'dr' else 'apparel-photogr-') + k; H = {}
    if only: V, K_ = {}, {}   # only some photos on people: the products stay as they are
    else: K_ = K
    for k, v in K_.items(): scale(V[full(k)]['ge'], v / V[full(k)]['ge']['k'])
    for k in D:
        if only or k[0] == 'w' and k[2] == '_': continue
        e = V[full(k)]; im = pic(G['f'].replace('#', str(e['p'])), e['o'], e['n']); al = im[..., 3]; rgb = (im[..., :3] * (al[..., None] / 255.) + 225 * (1 - al[..., None] / 255.)).astype(np.uint8)
        q = cut(rgb, al, D[k], e['ge'], DR(k))
        if k[:2] != 'm7': arms(al, D[k], e['ge'])
        H[hashlib.md5(al.tobytes()).hexdigest()] = (q, e['ge']); e['ge']['Q'] = q; S.append((k, show(rgb, al, e['ge'])))
    ids = {k.rsplit('-', 1)[0] for k in map(full, D) if k in V}
    for k, e in V.items():   # backs shared by several hoodies
        if k.rsplit('-', 1)[0] in ids and k.endswith('-back') and k not in {full(x) for x in D}:
            al = pic(G['f'].replace('#', str(e['p'])), e['o'], e['n'])[..., 3]; q, g = H[hashlib.md5(al.tobytes()).hexdigest()]; e['ge'].update({K: g[K] for K in 'LR' if K in g}, Q=q); n += 1
    for w in W_:
        if w['id'] not in D or not w['id'].startswith(only): continue
        im = pic(w['f'], w['o'], w['n'])[..., :3]; m = pic(w['f'], w['mo'], w['mn']); m = m[..., 0] if m.ndim == 3 else m; m = cv2.resize(m, (im.shape[1], im.shape[0]))
        w['ge']['Q'] = cut(im, m, D[w['id']], w['ge'], DR(w['id']), w['id'][:2] == 'wf'); S.append((w['id'], show(im, m, w['ge'])))
    print(len(S), 'photos,', n, 'shared backs')
    if sheet:
        for p in range(0, len(S), 6):
            C = []
            for k, i in S[p:p + 6]:
                if i.shape[0] > i.shape[1]: i = i[int(i.shape[0] * .18):int(i.shape[0] * .87)]
                i = cv2.resize(i, None, fx=660 / max(i.shape), fy=660 / max(i.shape), interpolation=cv2.INTER_AREA); c = np.full((670, 670, 3), 255, np.uint8); c[:i.shape[0], :i.shape[1]] = i; cv2.putText(c, k, (5, 660), 0, .6, (0, 0, 220), 2); C.append(c)
            C += [C[0] * 0] * (6 - len(C)); cv2.imwrite(f'/tmp/hp/r{p // 6}.jpg', np.vstack([np.hstack(C[:3]), np.hstack(C[3:])]))
    for f, h, d, t in (('sv2-geo.js', a, G, z), ('sv2-worn.js', a2, W_, z2)): open(R + f, 'w').write(h + json.dumps(d, separators=(',', ':')) + t)
if __name__ == '__main__': main('sheet' in sys.argv, next((a for a in sys.argv[1:] if a[:1] == 'w'), ''))   # hoodparts.py wf = only the photos wf_*
