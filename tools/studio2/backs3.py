"""STUDIO 29-31 (31 Dec 2026): 111 back photos -> photos/p-22.txt ..., sv2-geo.js, sv2-data.js. Outlines: worn3/matte (isnet) in /tmp/w2/p.  Can run again."""
import sys, os, re, json, glob, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from legs import R, load, dump
from geom import shape, body_cm
MAP = json.load(open('/mnt/project-files/photos/prompts/studio/backs-which-photo-for-which-product.json')); PER = 7
REUSE = {'e-commerce-appa-shirts-w4': 'e-commerce-appa-shirts-w1-back', 'gym-gym-tshirt': 'tee-m1-back', 'gym-gym-hoodie': 'apparel-photogr-m1-back', 'gym-yoga-leggings': 'new-womens-leggings-back', 'gym-v-waist-leggings': 'new-womens-leggings-back'}
# where the cloth below straps, cut-outs and hanging hoods starts (share of the photo height)
START = {'moroccan-modest-k4': .235, 'sportswear-prod-t3': .3, 'sportswear-prod-w9': .46, 'gym-swimsuit': .445, 'sportswear-prod-w7': .35, 'moroccan-modest-mr1': .285, 'moroccan-modest-mr4': .245, 'moroccan-modest-mr9': .335, 'sportswear-prod-b11': .295, 'sportswear-prod-b14': .31, 'sportswear-prod-pajamas-w10': .205, 'moroccan-modest-b5': .185, 'sportswear-prod-b5': .28}
a, G, z = load('sv2-geo.js'); b, S, y_ = load('sv2-data.js'); P = {i['id']: (i, q) for c in S['cats'] for q in c['subs'] for i in q['items']}; V = G['v']
def soft(im, p):
    f = cv2.GaussianBlur(im, (0, 0), 1).astype(np.float32); far = cv2.dilate((p > .3).astype(np.uint8), np.ones((41, 41))) == 0
    y, x = np.mgrid[:im.shape[0], :im.shape[1]] / 1000.; Q = np.stack([np.ones_like(x), x, y, x*x, y*y, x*y], -1); k, *_ = np.linalg.lstsq(Q[far][::53], f[far][::53], rcond=None)
    d = np.linalg.norm(f - Q @ k, axis=2); col = np.clip((d - 14) / 16, 0, 1); near = cv2.dilate((p > .5).astype(np.uint8), np.ones((9, 9))) > 0; core = cv2.erode((p > .9).astype(np.uint8), np.ones((9, 9))) > 0
    m = np.where(core, 1, np.where(near, col, 0)).astype(np.float32); n, l, st, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8)); ok = np.zeros(m.shape, np.uint8)
    for i in range(1, n):
        if st[i, 4] > 3000: ok[l == i] = 1
    m[cv2.dilate(ok, np.ones((5, 5))) == 0] = 0; return m
def one(j):
    cv2.setNumThreads(1); f, ids = j; n = os.path.basename(f)[:-4]; im = cv2.imread(f); p = cv2.imread('/tmp/w2/p/s' + n[1:] + '.png', 0).astype(np.float32) / 255
    if p.shape != im.shape[:2]: p = cv2.resize(p, im.shape[1::-1])
    m = soft(im, p); q = im[m > .97].astype(np.float32); med = np.median(q, 0); fc = P[ids[0]][0]['v']['front']; w = 0
    if med.min() > 175 and fc[4]:      # white cloth: the cast of the backdrop is taken out
        hi = np.percentile(q, 80, 0); g = hi.mean() / hi; im = np.clip(im * g * min(1.12, 246 / hi.mean()), 0, 255).astype(np.uint8); w = 1
    ys, xs = np.where(m > .5); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); k = 900 / max(y1 - y0, x1 - x0); M = np.float32([[k, 0, 500 - k * (x0 + x1) / 2], [0, k, 500 - k * (y0 + y1) / 2]])
    rim = cv2.inpaint(im, ((cv2.dilate((m > .02).astype(np.uint8), np.ones((3, 3))) > 0) & (m < .93)).astype(np.uint8), 3, cv2.INPAINT_TELEA)
    o = cv2.warpAffine(np.dstack([rim, (m * 255).astype(np.uint8)]), M, (1000, 1000), flags=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC); q = o[..., 3] > 128; yy, xx = np.where(q); c = np.median(o[q][:, :3], 0).astype(int)
    v = [round(float(t), 3) for t in (xx.min() / 1000, yy.min() / 1000, xx.max() / 1000, yy.max() / 1000)] + [w, '#%02x%02x%02x' % tuple(c[::-1])]; ge = {}
    for i in ids:
        it, sub = P[i]
        if it['t'] == 'top':
            g = shape(o[..., 3], it['n'], sub['n'], it.get('g'), True)
            if g and ids[0] in START: g['d'] = round(max(0, (START[ids[0]] - g['s']) / g['k'] - g['b'] * (.28 if re.search('hood', it['n'], re.I) else .17)), 1)
            if g: ge[i] = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in g.items()}
        else: ge[i] = dict((V[i + '-front'].get('ge') or {}))
    return n, ids, v, ge, 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 86])[1].tobytes()).decode()
if __name__ == '__main__':
    from multiprocessing import Pool
    J = [(f, [i for i in MAP[os.path.basename(f)[:-4]] if not P[i][0].get('pcs')]) for f in sorted(glob.glob('/tmp/ph/S29_*.jpg') + glob.glob('/tmp/ph/S30_*.jpg') + glob.glob('/tmp/ph/S31_*.jpg'))]
    for i, (it, _) in P.items():
        if it.get('pcs') and any(i in l for l in MAP.values()): it['v'].pop('back', None); V.pop(i + '-back', None)
    J = [j for j in J if j[1]]
    with Pool(4) as Z: res = Z.map(one, J, 2)
    for f in glob.glob(R + 'photos/p-*.txt'):
        if 22 <= int(re.search(r'p-(\d+)', f)[1]) < 40: os.remove(f)
    tot = 0
    for j in range(0, len(res), PER):
        pn = 22 + j // PER; off = 0; T = ''
        for n, ids, v, ge, d in res[j:j + PER]:
            line = f'bk-{n}\t{d}\n'
            for i in ids:
                P[i][0]['v']['back'] = v; V[i + '-back'] = {'p': pn, 'o': off, 'n': len(line) - 1, 'as': 'bk-' + n, **({'ge': ge[i]} if ge.get(i) else {})}
            T += line; off += len(line)
        open(R + f'photos/p-{pn}.txt', 'w').write(T); tot += off
    for i, src in REUSE.items():
        it, sub = P[i]; sid = src[:-5]; P[i][0]['v']['back'] = P[sid][0]['v']['back']; V[i + '-back'] = {**V[src], 'as': V[src].get('as', src)}
    dump('sv2-geo.js', a, G, z); dump('sv2-data.js', b, S, y_); json.dump(S, open('/tmp/svd.json', 'w')); print(len(res), 'photos', tot >> 10, 'KB', [i for r in res for i in r[1] if P[i][0]['t'] == 'top' and i not in r[3]])
