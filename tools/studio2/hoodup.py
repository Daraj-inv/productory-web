"""STUDIO 43 (31 Dec 2026): 14 hooded garments from behind with the hood UP -> photos/p-38.txt, p-39.txt, sv2-geo.js, sv2-data.js.
1) python3 hoodup.py norm <folder of the zip>   cut-outs, 1000 x 1000, in /tmp/w2/hu
2) points per photo in hoodup.txt (same letters as hoodparts.txt: H neck seam, A sleeve seam, B bottom band, C cuff)
3) python3 hoodup.py put"""
import sys, os, re, json, glob, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); O = '/tmp/w2/hu/'
WHO = {'01': 'apparel-photogr-m1 apparel-photogr-u1 apparel-photogr-m6 apparel-photogr-m2', '02': 'apparel-photogr-w1 apparel-photogr-w6', '03': 'apparel-photogr-m3 apparel-photogr-w3', '04': 'apparel-photogr-w2', '05': 'apparel-photogr-m7', '06': 'apparel-photogr-w8', '07': 'apparel-photogr-k1 apparel-photogr-k2', '08': 'gym-gym-hoodie', '09': 'sportswear-prod-pajamas-w10', '10': 'pan-yoke-jacket', '11': 'apparel-photogr-jackets-m4 apparel-photogr-jackets-k2 apparel-photogr-jackets-u3', '12': 'apparel-photogr-jackets-k1', '13': 'uniform-catalog-cn6', '14': 'apparel-photogr-w7 blank-dress-pro-dr-05'}
def soft(im, p):
    f = cv2.GaussianBlur(im, (0, 0), 1).astype(np.float32); far = cv2.dilate((p > .3).astype(np.uint8), np.ones((41, 41))) == 0
    y, x = np.mgrid[:im.shape[0], :im.shape[1]] / 1000.; Q = np.stack([np.ones_like(x), x, y, x*x, y*y, x*y], -1); k, *_ = np.linalg.lstsq(Q[far][::53], f[far][::53], rcond=None)
    d = np.linalg.norm(f - Q @ k, axis=2); col = np.clip((d - 14) / 16, 0, 1); near = cv2.dilate((p > .5).astype(np.uint8), np.ones((9, 9))) > 0; core = cv2.erode((p > .9).astype(np.uint8), np.ones((9, 9))) > 0
    m = np.where(core, 1, np.where(near, col, 0)).astype(np.float32); n, l, st, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8)); ok = np.zeros(m.shape, np.uint8)
    for i in range(1, n):
        if st[i, 4] > 1500: ok[l == i] = 1
    m[cv2.dilate(ok, np.ones((5, 5))) == 0] = 0; return m
def norm(D):
    from library import isnet
    for f in sorted(glob.glob(D + '/*/screen.jpeg')):
        n = os.path.basename(os.path.dirname(f))[:2]
        if n not in WHO: continue
        im = cv2.imread(f); p = isnet(im)
        if p.shape != im.shape[:2]: p = cv2.resize(p, im.shape[1::-1])
        m = soft(im, p); q = im[m > .97].astype(np.float32); med = np.median(q, 0); w = 0
        if med.min() > 175:
            hi = np.percentile(q, 80, 0); g = hi.mean() / hi; im = np.clip(im * g * min(1.12, 246 / hi.mean()), 0, 255).astype(np.uint8); w = 1
        ys, xs = np.where(m > .5); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); k = 920 / max(y1 - y0, x1 - x0); M = np.float32([[k, 0, 500 - k * (x0 + x1) / 2], [0, k, 500 - k * (y0 + y1) / 2]])
        rim = cv2.inpaint(im, ((cv2.dilate((m > .02).astype(np.uint8), np.ones((3, 3))) > 0) & (m < .93)).astype(np.uint8), 3, cv2.INPAINT_TELEA)
        o = cv2.warpAffine(np.dstack([rim, (m * 255).astype(np.uint8)]), M, (1000, 1000), flags=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC); cv2.imwrite(O + n + '.png', o)
        c = o[..., :3] * (o[..., 3:] / 255.) + np.array([200, 170, 120]) * (1 - o[..., 3:] / 255.); g = cv2.cvtColor(c.astype(np.uint8), cv2.COLOR_BGR2GRAY); g = cv2.createCLAHE(3, (8, 8)).apply(g); s = cv2.cvtColor(g, cv2.COLOR_GRAY2BGR)
        for i in range(0, 1000, 50): v = (0, 0, 255) if i % 100 == 0 else (0, 200, 255); cv2.line(s, (i, 0), (i, 999), v, 1); cv2.line(s, (0, i), (999, i), v, 1); (i % 100 == 0) and (cv2.putText(s, str(i // 10), (i + 2, 12), 0, .45, (255, 0, 0), 1), cv2.putText(s, str(i // 10), (2, i + 14), 0, .45, (255, 0, 0), 1))
        cv2.imwrite(O + 'g' + n + '.jpg', s); print(n, w, med.astype(int))
if __name__ == '__main__' and sys.argv[1] == 'norm': norm(sys.argv[2])
def points():
    """the photos are symmetrical: only the left half is written, the right half is its mirror"""
    D = {}; k = None
    for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'hoodup.txt')):
        t = l.split()
        if t[0].isdigit(): k = t[0]; D[k] = []; c = float(t[1]) if len(t) > 1 else 0; continue
        P = np.array([[float(v) / (1 if c else 100) for v in q.split(',')] for q in t[1:]]); M = P * [-1, 1] + [2 * c if c else 1, 0]
        if t[0] in 'HB': D[k].append((t[0], np.vstack([P, M[::-1][1:]])))
        elif t[0] == 'C': D[k] += [('C', P), ('C', M[::-1])]
        else: D[k] += [('A', P), ('A', M)]
    return D
def put():
    from legs import R, load, dump
    from geom import shape
    from hoodparts import cut
    a, G, z = load('sv2-geo.js'); b, S, y_ = load('sv2-data.js'); V = G['v']; P = {i['id']: (i, q) for c in S['cats'] for q in c['subs'] for i in q['items']}; T = ''; off = 0; pn = 38; PT = points(); sh = []; dirty = {}
    for n, ids in WHO.items():
        o = cv2.imread(O + n + '.png', -1); m = o[..., 3]; ids = ids.split(); comp = (o[..., :3] * (m[..., None] / 255.) + 255 * (1 - m[..., None] / 255.)).astype(np.uint8); q = m > 128; yy, xx = np.where(q); c = np.median(o[q][:, :3], 0).astype(int)
        v = [round(float(t), 3) for t in (xx.min() / 1000, yy.min() / 1000, xx.max() / 1000, yy.max() / 1000)] + [0 if n == '13' else 1, '#%02x%02x%02x' % tuple(c[::-1])]
        e = {}; Q = cut(comp, m, PT[n], e, n == '14'); hp = np.array(Q['h'][0]).reshape(-1, 2) * 1000; body = m.copy(); cv2.fillPoly(body, [hp.round().astype(np.int32)], 0); neck = max(p[1] for p in PT[n][[k for k, _ in PT[n]].index('H')][1])
        line = f'hu-{n}\tdata:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 88])[1].tobytes()).decode() + '\n'
        if off > 700000: open(R + f'photos/p-{pn}.txt', 'w').write(T); T = ''; off = 0; pn += 1
        for i in ids:
            it, sub = P[i]; old = V.get(i + '-back', {}).get('ge', {}); b2 = body.copy()
            if n == '09': b2[int(.567 * 1000):] = 0
            g = shape(b2, it['n'], sub['n'], it.get('g'), True); g = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in g.items()}; g.update(e); g.pop('d', None); g['s'] = round(float(neck), 4); g['up'] = 1; g['cx'] = .5
            if n == '09': g['y'] = [v[1], v[3]]
            if n == '14': g.update(arms(m, g))
            if n == '10': g['Q'] = {'h': Q['h'], 'p': [[.42, .305, .5, .297, .58, .305, .703, .355, .698, .42, .6, .41, .5, .408, .4, .41, .302, .42, .297, .355]]}
            elif n == '09': g['Q'] = {'h': Q['h'], 'r': [[.385, .533, .615, .533, .615, 1, .385, 1]]}
            else: g['Q'] = {k: x for k, x in Q.items() if k in 'hr'}
            for k in ('U', 'lp'):
                if k in old: g[k] = old[k]
            V[i + '-back'] = {'p': pn, 'o': off, 'n': len(line) - 1, 'as': 'hu-' + n, 'ge': g}; it['v']['back'] = v
            print(i, 'k', old.get('k'), g['k'], 'b', old.get('b'), g['b'], {k: g.get(k) for k in ('la', 'lw', 'll', 'ra', 'rw', 'rl', 's', 'ln')})
        T += line; off += len(line); w = comp.copy()
        for k, col in (('h', (0, 0, 255)), ('r', (0, 160, 0)), ('p', (200, 0, 200))):
            for p in g['Q'].get(k, []): cv2.polylines(w, [(np.array(p).reshape(-1, 2) * 1000).astype(np.int32)], True, col, 3)
        for k in 'LR':
            if k in g and isinstance(g[k], list): cv2.polylines(w, [(np.array(g[k]).reshape(-1, 2) * 1000).astype(np.int32)], True, (255, 90, 0), 3)
        sh.append(cv2.resize(w, (480, 480)))
    open(R + f'photos/p-{pn}.txt', 'w').write(T); dump('sv2-geo.js', a, G, z); dump('sv2-data.js', b, S, y_); json.dump(S, open('/tmp/svd.json', 'w'))
    while len(sh) % 5: sh.append(sh[0] * 0)
    cv2.imwrite(O + 'sheet.jpg', np.vstack([np.hstack(sh[i:i + 5]) for i in range(0, len(sh), 5)]))
def arms(m, g):
    """middle, tilt, width and length of both sleeves, measured inside their outlines"""
    H, W = m.shape; r = {}
    for K in 'LR':
        z = np.zeros((H, W), np.uint8); cv2.fillPoly(z, [(np.array(g[K]).reshape(-1, 2) * [W, H]).round().astype(np.int32)], 1); z[m < 128] = 0
        n, l, st, _ = cv2.connectedComponentsWithStats(z); z = l == 1 + int(np.argmax(st[1:, 4])); R = [(y, np.where(z[y])[0]) for y in range(H) if z[y].sum() > 3]; y = np.array([q[0] for q in R]); x = np.array([q[1].mean() for q in R]); w = np.array([len(q[1]) for q in R]); i, j = len(y) // 6, len(y) * 5 // 6
        t = np.polyfit(y[i:j], x[i:j], 1); a = np.degrees(np.arctan(-t[0])); q = K.lower(); c = len(y) // 2; r.update({q + 'a': round(float(a), 1), q + 'c': [round(float(np.polyval(t, y[c])) / W, 4), round(float(y[c]) / H, 4)], q + 'w': round(float(np.median(w[i:j]) * np.cos(np.radians(a)) / (g['k'] * W)), 1), q + 'l': round(float(len(y) / np.cos(np.radians(a)) / (g['k'] * W)), 1)})
    return r
WWHO = {'15': ('m', 'apparel-photogr-m1 apparel-photogr-u1 apparel-photogr-m6 apparel-photogr-m2'), '16': ('m', 'apparel-photogr-m3'), '17': ('m', 'apparel-photogr-m7'), '18': ('w', 'apparel-photogr-w1 apparel-photogr-w6'), '19': ('w', 'apparel-photogr-w3'), '20': ('w', 'apparel-photogr-w2'), '21': ('b', 'apparel-photogr-k1 apparel-photogr-k2'), '22': ('g', 'apparel-photogr-k1 apparel-photogr-k2')}
def worn(D):
    """the 8 photos on people -> photos/w-k29.txt, w-k30.txt, sv2-worn.js; the older backs with the hood hanging down leave these products"""
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'worn3')); sys.argv = ['x']; from library import isnet; from legs import R, load; from hoodparts import cut; from geom import body_cm; import pk
    PT = points(); res = []; sh = []; a, G, z = load('sv2-geo.js'); V = G['v']
    for n, (who, ids) in WWHO.items():
        im = cv2.imread(glob.glob(D + f'/{n}_*/screen.jpeg')[0]); H, W = im.shape[:2]; p = isnet(im); p = cv2.resize(p, (W, H)) if p.shape != (H, W) else p; lab = cv2.cvtColor(cv2.medianBlur(im, 3), cv2.COLOR_BGR2LAB).astype(int); L, aa, bb = lab[..., 0], lab[..., 1] - 128, lab[..., 2] - 128
        m = ((p > .5) & (L > 150) & ~((aa > 5) & (bb > 9))).astype(np.uint8); m[int(.62 * H):] = 0; m = cv2.morphologyEx(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5))), cv2.MORPH_CLOSE, np.ones((7, 7))); c, l, st, _ = cv2.connectedComponentsWithStats(m); m = (l == 1 + int(np.argmax(st[1:, 4]))).astype(np.uint8)
        c, l, st, _ = cv2.connectedComponentsWithStats(1 - m)
        for i in range(1, c):
            if st[i, 4] < 1200: m[l == i] = 1
        e = {}; Q = cut(im, m * 255, PT[n], e, False, True); hl = [q for k, q in PT[n] if k == 'H'][0]; ids = ids.split(); b = V[ids[0] + '-back']['ge']['b']; ys, xs = np.where(m); bx = pk.box(m); s = max(q[1] for q in hl); y = int((s + .13) * H)
        body = m.copy()
        for K in 'LR':
            if K in e: cv2.fillPoly(body, [(np.array(e[K]).reshape(-1, 2) * [W, H]).round().astype(np.int32)], 0)
        wd = np.median([body[q].sum() for q in range(y, y + 40)]); xc = np.median([np.where(body[q])[0].mean() for q in range(y, y + 40)]) / W
        g = {'s': round(float(s), 4), 'cx': round(float(xc), 4), 'k': round(float(wd / b / W), 5), 'y': [round(float(ys.min()) / H, 4), round(float(max(np.where(body)[0])) / H, 4)], 'b': b, 'U': 1, 'up': 1, 'Q': {k: v for k, v in Q.items() if k in 'hr'}, **e}
        if 'L' in g: g.update(arms(m * 255, g))
        w = {'id': 'x43_' + n + 'b', 'p': ids, 'l': pk.WHO[who] + ', full body, back', 'side': 'back', 'ge': g, 'box': bx}; res.append((w, [('', pk.webp(im, 80)), (':m', pk.webp(pk.soft(m, im), 62))])); print(n, {k: g.get(k) for k in ('k', 'cx', 's', 'y', 'la', 'lw', 'll', 'ra', 'rw', 'rl')})
        o = im.copy(); o[m > 0] = o[m > 0] // 2 + np.array([30, 30, 120], np.uint8)
        for q, col in [(q, (0, 0, 255)) for q in g['Q']['h']] + [(q, (0, 255, 0)) for q in g['Q'].get('r', [])] + [(g[K], (255, 90, 0)) for K in 'LR' if K in g]: cv2.polylines(o, [(np.array(q).reshape(-1, 2) * [W, H]).astype(np.int32)], True, col, 3)
        sh.append(cv2.resize(o[:int(H * .65)], (450, int(H * .65 * 450 / W))))
    cv2.imwrite(O + 'wsheet.jpg', np.vstack([np.hstack(sh[:4]), np.hstack(sh[4:])]))
    for j in range(0, 8, 4):
        f = f'photos/w-k{29 + j // 4}.txt'; o = 0; T = ''
        for w, L in res[j:j + 4]:
            w['f'] = f
            for s_, d in L: line = w['id'] + s_ + '\t' + d + '\n'; z = s_[1:]; w[z + 'o'] = o; w[z + 'n'] = len(line) - 1; o += len(line); T += line
        open(R + f, 'w').write(T)
    t = open(R + 'sv2-worn.js').read(); i = t.index('window.SVW=') + 11; new = {q for _, x in WWHO.values() for q in x.split()}; old = [x for x in json.loads(t[i:].rstrip().rstrip(';')) if x['id'][:4] != 'x43_']; drop = 0
    for x in old:
        if x.get('side') == 'back' and any(q in new for q in x['p']): drop += 1; x['p'] = [q for q in x['p'] if q not in new]
    old = [x for x in old if x['p']]; open(R + 'sv2-worn.js', 'w').write(t[:i] + json.dumps([w for w, _ in res] + old, separators=(',', ':')) + ';\n'); print('older backs taken off', drop)
if __name__ == '__main__' and sys.argv[1] == 'put': put()
if __name__ == '__main__' and sys.argv[1] == 'worn': worn(sys.argv[2])
