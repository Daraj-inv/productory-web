"""The real sleeve seam. geom.py knows the underarms; here the seam sewn into each garment is found in the photo
(the thin dark line from the shoulder corner to the underarm, then the shadow between arm and body), and the sleeve
outlines L / R of sv2-geo.js and sv2-worn.js are drawn along it. Changes no photo. Run after geo.py and worn.py:
  python3 tools/studio2/seam.py [sheet]"""
import json, os, re, sys, base64
import cv2, numpy as np
R = '/home/user/productory-web/'
def lines(im, m):
    """how much every pixel looks like a seam: darker than both sides (a line) or a change of shade (a fold edge)"""
    g = cv2.GaussianBlur(im, (0, 0), 1.3).astype(np.float32); mm = m > 128; med = float(np.median(g[mm])) if mm.any() else 200; g[~mm] = med
    g = g / max(med, 40) * 200; out = np.zeros_like(g)
    for r in (4, 7):
        a = np.roll(g, r, 1); b = np.roll(g, -r, 1); out = np.maximum(out, np.clip(np.minimum(a, b) - g, 0, 22) * 1.6 + np.clip(abs(a - b), 0, 30) * .28)
    edge = cv2.erode(mm.astype(np.uint8), np.ones((9, 15))) == 0; out[edge] = 0
    return cv2.GaussianBlur(out, (0, 0), 1.1)
def top(m, x):
    c = np.where(m[:, int(np.clip(x, 0, m.shape[1] - 1))] > 128)[0]; return c[0] if len(c) else None
def fit(rp, m, u, sg, bw, raglan, loose, worn):
    """shoulder to underarm: the curve that lies best on the visible seam"""
    H, W = m.shape; best = None; t = np.linspace(0, 1, 40); mu, sd = (-.2, .12) if raglan else (.19, .07) if loose else (.12, .05); lo, hi = (-.42, -.04) if raglan else (.0, .26) if loose else (.0, .24)
    for d in np.arange(lo, hi, .01):
        sx = u[0] + sg * d * bw; sy = top(m, sx)
        if sy is None or sy > u[1] - bw * .12: continue
        for du in (-.03, -.015, 0, .015):
            ux = u[0] + sg * du * bw
            for q in ((-.16, -.13, -.1, -.07, -.04, -.01) if raglan else (-.02, .0, .02, .04, .06, .08)):
                x = sx + (ux - sx) * t - sg * np.sin(np.pi * t ** 1.15) * q * bw; y = sy + (u[1] - sy) * t
                v = rp[np.clip(y, 0, H - 1).astype(int), np.clip(x, 0, W - 1).astype(int)][3:-2]
                s = v.mean() + 2.5 * np.mean(v > 3) - 1.6 * ((d - mu) / sd) ** 2 - (0 if raglan else 12 * abs(q - .03)) - 10 * abs(du)
                if best is None or s > best[0]: best = (s, np.stack([x, y], 1), d, float(np.mean(v > 3)))
    return best
def lower(rp, m, p, sg, bw, yend, near=.16, out=.32):
    """below the underarm: follow the shadow (or the gap) between the arm and the body"""
    H, W = m.shape; y0 = int(p[1]); y1 = int(min(yend, H - 1)); n = y1 - y0
    if n < 12: return np.array([p])
    o = np.arange(-int(.035 * bw), int(out * bw) + 1); C = np.zeros((n, len(o)), np.float32)
    for i in range(n):
        x = np.clip(p[0] + sg * o, 0, W - 1).astype(int); g = m[y0 + i, x] < 128; row = m[y0 + i] > 128
        far = (np.where(row)[0].max() if sg > 0 else np.where(row)[0].min()) if row.any() else 0   # a gap has the arm on its other side
        C[i] = np.where(g, np.where((far - x) * sg > 3, -16, 30), -rp[y0 + i, x] + np.where(o > near * bw, 5, 0)) + .05 * np.abs(o - .01 * bw); C[i][np.abs(o) > .012 * bw + .22 * i] += 60
    D = C.copy(); D[0] += np.abs(o) * 4; B = np.zeros(D.shape, int)
    for i in range(1, n):
        c = np.stack([np.concatenate([[1e9], D[i - 1, :-1]]) + 2.6, D[i - 1], np.concatenate([D[i - 1, 1:], [1e9]]) + 2.6]); B[i] = c.argmin(0) - 1; D[i] += c.min(0)
    j = int(D[-1].argmin()); path = [j]
    for i in range(n - 1, 0, -1): j = j + B[i, j]; path.append(j)
    x = p[0] + sg * o[np.array(path[::-1])]; k = max(5, int(bw * .06) | 1); pad = np.pad(x, k // 2, mode='edge'); x = np.convolve(pad, np.ones(k) / k, 'valid')[:n]; x[0] = p[0]
    ii = np.unique(np.linspace(0, n - 1, min(16, n)).astype(int)); return np.stack([x[ii], y0 + ii], 1)
def cuff(m, u, sg, bw):
    """where the sleeve ends: below it the outline steps back to the body"""
    H, W = m.shape; b = m > 128; ys, xs = np.where(b); long = (np.ptp(ys) + 1) / (np.ptp(xs) + 1) > 1.25; need = (.03 if long else .21) * bw
    e = np.array([(np.where(b[y])[0].max() if sg > 0 else -np.where(b[y])[0].min()) if b[y].any() else -1e4 for y in range(H)], float)
    for y in range(int(u[1] + .06 * bw), H - 14):
        if e[y] < -9e3 or e[y] < (u[0] if sg > 0 else -u[0]) + .06 * bw: continue
        if e[y] - e[y + 7] > need and e[y + 7] > -9e3 and e[y] - e[y + 14] > need:
            z = y + 7
            while z < H - 4 and e[z] - e[z + 3] > 1.5: z += 1
            return z + 2
    return H
WINGS = r'butterfly|kaftan|cape|batwing|coverall|poncho|farasha|pinafore|dungaree|strap'   # cut in one piece: no sleeve seam
def refine(im, m, ge, name, worn=None, both=True):
    """new L / R for one photo, or None when it has no sleeves"""
    if 'L' not in ge or 'R' not in ge: return None
    H, W = m.shape; rp = lines(im, m); out = {}; rag = bool(re.search('raglan|baseball', name, re.I))
    if rag: q = cv2.GaussianBlur(im, (0, 0), 3).astype(np.float32); rp = np.clip(abs(np.roll(q, 9, 1) - np.roll(q, -9, 1)), 0, 60) * .5; rp[cv2.erode((m > 128).astype(np.uint8), np.ones((9, 27))) == 0] = 0
    loose = bool(re.search('oversize|boxy|boyfriend|drop|kaftan|abaya|jalabiya|thobe|kandura|relaxed|hoodie|sweat|puffer|coat|robe', name, re.I))
    U = {K: (ge[K][14] * W, ge[K][15] * H) for K in 'LR'}; bw = U['R'][0] - U['L'][0]; F = {K: fit(rp, m, U[K], 1 if K == 'R' else -1, bw, rag, loose, worn) for K in 'LR'}
    if not F['L'] or not F['R']: return None
    # both sides are sewn the same: the clearer one decides when they disagree
    if abs(F['L'][2] - F['R'][2]) > .03:
        g, b = ('L', 'R') if F['L'][0] > F['R'][0] else ('R', 'L'); sg = 1 if b == 'R' else -1; P = F[g][1]; c = U[g]; Q = np.stack([U[b][0] - (P[:, 0] - c[0]), P[:, 1] + (U[b][1] - c[1])], 1); sy = top(m, Q[0, 0])
        if sy is not None and sy < U[b][1] - bw * .1: Q[:, 1] = sy + (Q[:, 1] - Q[0, 1]) * (U[b][1] - sy) / max(1, Q[-1, 1] - Q[0, 1]); F[b] = (F[b][0], Q, F[g][2], F[b][3])
    for K, sg in (('L', -1), ('R', 1)):
        P = F[K][1]; ycap = max(ge[K][i] for i in range(1, len(ge[K]), 2)) * H
        if worn: ycap = min(ycap, worn * H)
        ycap = min(ycap, max(cuff(m, U[K], sg, bw), P[-1, 1] + 14)); low = lower(rp, m, P[-1], sg, bw, min(ycap, H - 1), .07 if worn else .16); far = W * 1.033 if sg > 0 else -W * .033; ytop = P[0, 1] - H * .07
        a = P[::4]; a = np.vstack([a, P[-1:]]) if not np.allclose(a[-1], P[-1]) else a
        poly = np.vstack([[[P[0, 0] + sg * (P[0, 0] - a[1, 0]) * sg * .4, ytop]], a, low[1:], [[low[-1, 0], ycap], [far, ycap], [far, ytop]]])
        # keep only the piece that hangs from the shoulder: a flared hem or a sliver beside the body is not sleeve
        pm = np.zeros((H, W), np.uint8); cv2.fillPoly(pm, [np.int32(poly)], 1); pm = ((pm > 0) & (m > 128)).astype(np.uint8); op = cv2.morphologyEx(pm, cv2.MORPH_OPEN, np.ones((5, 5))); n, l, st, _ = cv2.connectedComponentsWithStats(op); big = [i for i in range(1, n) if st[i, 4] > 150]
        if not big: out[K] = []; continue
        a0 = min(big, key=lambda i: st[i, 1] - st[i, 4] / (bw * bw) * H * .2)
        if st[a0, 4] < .012 * (m > 128).sum(): out[K] = []; continue   # not a sleeve
        if n > 2 or pm.sum() - op.sum() > 400:
            rest = (m > 128) & (l != a0); rest = cv2.morphologyEx(rest.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3))) > 0; q = cv2.dilate((l == a0).astype(np.uint8), np.ones((9, 9))); q[rest] = 0
            c = max(cv2.findContours(q, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea); poly = cv2.approxPolyDP(c, 1.6, True)[:, 0].astype(float)
        out[K] = [round(float(v) / b, 3) for p in poly for v, b in ((p[0], W), (p[1], H))]
    if not out['L'] or not out['R']: out['L'] = out['R'] = []
    out['q'] = round((F['L'][3] + F['R'][3]) / 2, 2); return out
def load_js(f):
    s = open(R + f).read(); i = s.index('=', s.index('window.')) + 1; i += len(s[i:]) - len(s[i:].lstrip()); D, n = json.JSONDecoder().raw_decode(s[i:]); return s[:i], D, s[i + n:]
def pic(f, o, n):
    with open(R + f, 'rb') as h: h.seek(o); s = h.read(n).decode('latin1')
    b = s[s.index('base64,') + 7:].strip(); return cv2.imdecode(np.frombuffer(base64.b64decode(b), np.uint8), -1)
def draw(im, m, g):
    """test picture: sleeves plain, body in a colour"""
    H, W = m.shape; s = np.zeros((H, W), np.uint8)
    for K in 'LR':
        if g.get(K): cv2.fillPoly(s, [np.int32(np.array(g[K]).reshape(-1, 2) * [W, H])], 255)
    o = im.astype(np.float32); b = (m > 128) & (s == 0); o[b] = o[b] * [.75, .45, .2]; b = (m > 128) & (s > 0); o[b] = o[b] * [.85, .95, 1.]; return o.astype(np.uint8)
CAP = {'wgw': .575, 'wgm': .60}
def main(sheet=False):
    D = load_js('sv2-data.js')[1]; N = {i['id']: i['n'] for c in D['cats'] for q in c['subs'] for i in q['items']}
    a, G, z = load_js('sv2-geo.js'); V = G['v']; S = []; done = {}
    for k, e in V.items():
        ge = e.get('ge') or {}
        if 'L' not in ge or 'U' in ge: continue
        if re.search(WINGS + '|couple|matching|family', N.get(k.rsplit('-', 1)[0], ''), re.I): ge.update(L=[], R=[], U=1); continue
        im = pic(G['f'].replace('#', str(e['p'])), e['o'], e['n']); al = im[..., 3]; rgb = (im[..., :3] * (al[..., None] / 255.) + 225 * (1 - al[..., None] / 255.)).astype(np.uint8)
        g = refine(cv2.cvtColor(rgb, cv2.COLOR_BGR2GRAY), al, ge, N.get(k.rsplit('-', 1)[0], ''))
        if not g: continue
        q = g.pop('q'); done[k] = q; ge.update(g); ge['U'] = 1
        if sheet: S.append((k, q, draw(rgb, al, ge)))
    a2, W_, z2 = load_js('sv2-worn.js'); S2 = []
    for w in W_:
        ge = w.get('ge') or {}
        if 'L' not in ge or 'U' in ge or w['id'][0] != 'w': continue
        if re.search(WINGS, N.get(w['p'][0], ''), re.I) or w['id'][:5] in ('wg_03', 'wg_06'):
            ge.update(L=[], R=[], U=1); continue
        im = pic(w['f'], w['o'], w['n'])[..., :3]; m = pic(w['f'], w['mo'], w['mn']); m = m[..., 0] if m.ndim == 3 else m; m = cv2.resize(m, (im.shape[1], im.shape[0])); i = int(w['id'][3:5])
        cap = ({'wg': .60 if 21 < i < 26 else .575}.get(w['id'][:2]) or (.6 if re.search('abaya|dress|gown|thobe|kandura', N.get(w['p'][0], ''), re.I) else None))
        g = refine(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), m, ge, N.get(w['p'][0], ''), cap or 1.0)
        if not g: continue
        q = g.pop('q'); done[w['id']] = q; ge.update(g); ge['U'] = 1
        if sheet: S2.append((w['id'], q, draw(im, m, ge)))
    print(len(done), 'photos', 'clear seam', sum(v > .5 for v in done.values()))
    if sheet:
        for nm, L, cw in (('flat', S, 200), ('worn', S2, 200)):
            C = []
            for k, q, i in L: t = cv2.resize(i, (cw, int(i.shape[0] * cw / i.shape[1])), interpolation=cv2.INTER_AREA); cv2.putText(t, f'{k[-22:]} {q}', (2, 10), 0, .33, (0, 0, 220), 1); C.append(t)
            for p in range(0, len(C), 60):
                c = C[p:p + 60]; c += [np.zeros_like(c[0])] * (-len(c) % 10); h = max(x.shape[0] for x in c); c = [np.pad(x, ((0, h - x.shape[0]), (0, 0), (0, 0))) for x in c]; cv2.imwrite(f'/tmp/w/seam-{nm}-{p // 60}.jpg', np.vstack([np.hstack(c[i:i + 10]) for i in range(0, len(c), 10)]))
        return
    for f, h, d, t in (('sv2-geo.js', a, G, z), ('sv2-worn.js', a2, W_, z2)): open(R + f, 'w').write(h + json.dumps(d, separators=(',', ':')) + t)
if __name__ == '__main__': main('sheet' in sys.argv)
