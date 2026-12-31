"""STUDIO 45 (31 Dec 2026): 5 photos on people -> photos/w-k31.txt, sv2-worn.js; 3 clear bags -> photos/bg-NN.txt, bags2.json.  python3 s45.py <folder>"""
import sys, os, glob, json, re, base64, cv2, numpy as np
A = sys.argv[1]; H_ = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H_, H_ + '/worn3']; sys.argv = ['x']
from library import isnet; from legs import R, load; from geom import geom, body_cm; import pk
a, G, z = load('sv2-geo.js'); V = G['v']; WH = {'01': ('w', 'gym-burkini-marble', .66, .43), '02': ('w', 'gym-burkini-blocks', .645, .43), '03': ('w', 'gym-burkini-botanical', .64, .43), '04': ('w', 'modest-swimwear-bk-04', .65, .43), '05': ('m', 'uniform-catalog-cn5', .56, .3)}
X26 = next(w for w in json.loads((lambda t: t[t.index('window.SVW=') + 11:].rstrip().rstrip(';'))(open(R + 'sv2-worn.js').read())) if w['id'] == 'x26_07f')['ge']
one = lambda n: glob.glob(f'{A}/s45_{n}_*')[0]; res = []; sh = []
for n, (who, pid, end, _) in WH.items():
    im = cv2.imread(one(n)); H, W = im.shape[:2]; p = isnet(im); p = cv2.resize(p, (W, H)) if p.shape != (H, W) else p; ycc = cv2.cvtColor(cv2.medianBlur(im, 3), cv2.COLOR_BGR2YCrCb).astype(int); lab = cv2.cvtColor(cv2.medianBlur(im, 3), cv2.COLOR_BGR2LAB).astype(int); L, aa, bb = lab[..., 0], lab[..., 1] - 128, lab[..., 2] - 128
    per = p > .5; yy, xx = np.mgrid[:H, :W]; fx = W / 2; skin = (aa > 7) & (bb > 9) & (L < 235)
    zone = ((np.hypot((xx - fx) / 60, (yy - .125 * H) / 78) < 1) & (yy < .19 * H)) | ((yy > .535 * H) & (yy < .63 * H) & ((xx < .4 * W) | (xx > .6 * W))) | (yy > .875 * H)
    m = per & ~(skin & zone)
    if n == '05':
        hs = cv2.cvtColor(cv2.medianBlur(im, 3), cv2.COLOR_BGR2HSV).astype(int); org = (hs[..., 0] < 21) & (hs[..., 1] > 165) & (hs[..., 2] > 95); box = np.zeros((H, W), np.uint8); q = cv2.morphologyEx(org.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((75, 9))); m = (q > 0) & per & (yy > .19 * H) & (yy < .585 * H) & ~(skin & (hs[..., 1] < 170) & ((yy > .5 * H) | (yy < .235 * H)))
    m = cv2.morphologyEx(cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5))), cv2.MORPH_CLOSE, np.ones((7, 7))); c, l, st, _ = cv2.connectedComponentsWithStats(m); m = np.isin(l, [i for i in range(1, c) if st[i, 4] > 2500]).astype(np.uint8)
    b = V[pid + '-front']['ge']['b']; t = m.copy(); t[int(end * H):] = 0; g = geom(t * 255, b, False, .78, (.378, .615, .32) if n == '05' else None); g.pop('nk', None); g = {k: ([round(float(q), 3) for q in x] if k in 'LR' else x) for k, x in g.items()}; g['b'] = b; g['U'] = 1; ys = np.where(m)[0]; g['y'] = [round(float(ys.min()) / H, 4), round(float(ys.max()) / H, 4)]
    if n != '05': g = dict(X26, U=1, b=b, k=round(X26['k'] * X26['b'] / b, 5), y=g['y'], s=round((X26['s'] + 0), 4))
    for q in ('d', 'p'):
        if q in V[pid + '-front']['ge']: g[q] = V[pid + '-front']['ge'][q]
    print(n, {k: g.get(k) for k in ('s', 'cx', 'k', 'y', 'b', 'd', 'la', 'lw', 'll', 'ra', 'rw', 'rl')})
    res.append(({'id': 'x45_' + n + 'f', 'p': [pid], 'l': pk.WHO[who] + ', full body', 'side': 'front', 'ge': g, 'box': pk.box(m)}, [('', pk.webp(im, 90)), (':m', pk.webp(pk.soft(m, im), 80))]))
    o = im.copy(); o[m > 0] = o[m > 0] // 2 + np.array([30, 30, 120], np.uint8)
    for K in 'LR':
        if K in g: cv2.polylines(o, [(np.array(g[K]).reshape(-1, 2) * [W, H]).astype(np.int32)], True, (0, 255, 0), 3)
    sh.append(cv2.resize(o, (500, int(H * 500 / W))))
cv2.imwrite('/tmp/w2/v.png', np.hstack(sh)); f = 'photos/w-k31.txt'; o = 0; T = ''
for w, Ls in res:
    w['f'] = f
    for s_, d in Ls: line = w['id'] + s_ + '\t' + d + '\n'; k = s_[1:]; w[k + 'o'] = o; w[k + 'n'] = len(line) - 1; o += len(line); T += line
open(R + f, 'w').write(T); t = open(R + 'sv2-worn.js').read(); i = t.index('window.SVW=') + 11; old = [x for x in json.loads(t[i:].rstrip().rstrip(';')) if x['id'][:4] != 'x45_']; open(R + 'sv2-worn.js', 'w').write(t[:i] + json.dumps([w for w, _ in res] + old, separators=(',', ':'), ensure_ascii=False) + ';\n')
import bags2; bags2.OWN += bags2.OUT; J = json.load(open(R + 'tools/studio2/bags2.json')); n = '%02d' % (1 + max(int(re.search(r'(\d+)\.txt', q)[1]) for q in glob.glob(R + 'photos/bg-*.txt') if 'bg-s45' not in q)); T = ''; off = 0
for q, k in (('06', 'burkini_marble'), ('07', 'burkini_colour_block'), ('08', 'burkini_botanical')):
    tmp = f'/tmp/w2/S45_BAG_{k}.jpg'; cv2.imwrite(tmp, cv2.imread(one(q)), [cv2.IMWRITE_JPEG_QUALITY, 97]); _, e, d, _ = bags2.one(tmp); line = f'bg-{k}\t{d}\n'; e['pk'] = ['photos/bg-s45.txt', 'bg-' + k, off, len(line) - 1]; e['src'] = 'pk'; J['K']['bag-' + k] = e; J['use']['bag-' + k] = ['gym-' + {'burkini_marble': 'burkini-marble', 'burkini_colour_block': 'burkini-blocks', 'burkini_botanical': 'burkini-botanical'}[k]]; T += line; off += len(line)
open(R + 'photos/bg-s45.txt', 'w').write(T); json.dump(J, open(R + 'tools/studio2/bags2.json', 'w'), separators=(',', ':'))
