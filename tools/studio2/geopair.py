"""Front and back of one product must agree: where the sleeves touch the body in one photo, take the underarms from the other photo.
Runs on sv2-geo.js after geo.py (geo.py calls it); run alone it only corrects sv2-geo.js."""
import sys, os, re, json, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geom import shape, SLEEVELESS
R = '/home/user/productory-web/'
def main():
    t = open(R + 'sv2-geo.js').read(); i = t.index('{'); G = json.loads(t[i:t.rindex('}') + 1]); V = G['v']
    D = json.load(open('/tmp/svd.json')); P = {i['id']: (i, q['n']) for c in D['cats'] for q in c['subs'] for i in q['items']}
    good = lambda g: 'L' in g and 'R' in g and max(g['lw'], g['rw']) < 45 and abs(g['la'] + g['ra']) < 14 and abs(g['cx'] - .5) < .04
    out = []
    for p, (it, sub) in P.items():
        a, b = (V.get(f'{p}-{s}', {}) for s in ('front', 'back')); ga, gb = a.get('ge') or {}, b.get('ge') or {}
        if 'k' not in ga or 'k' not in gb or re.search(SLEEVELESS + '|beach maxi', it['n'], re.I) or good(ga) == good(gb): continue
        ref, bad, side = (ga, gb, 'back') if good(ga) else (gb, ga, 'front'); key = f'{p}-{side}'; src = V[key].get('as', key)
        im = cv2.imread(f'/tmp/sv/{src}.webp', -1); al = im[..., 3]; H, W = al.shape; ys, xs = (al > 60).nonzero()
        rs = V[f"{p}-{'front' if side == 'back' else 'back'}"].get('as', f"{p}-{'front' if side == 'back' else 'back'}"); rh, rw = cv2.imread(f'/tmp/sv/{rs}.webp', -1).shape[:2]
        h0, h1 = (ref['y'][1] - ref['y'][0]) * rh / rw, (ys.max() - ys.min()) / W; k = ref['k'] * h1 / h0; cx = (xs.min() + xs.max()) / 2 / W
        y = ys.min() / H + (ref['L'][15] - ref['y'][0]) / (ref['y'][1] - ref['y'][0]) * (ys.max() - ys.min()) / H; w = ref['b'] * k / 2
        g = shape(al, it['n'], sub, it.get('g'), side == 'back', (cx - w, cx + w, y))
        if not g or 'L' not in g or max(abs(g['la']), abs(g['ra'])) > 75: continue
        V[key]['ge'] = {q: ([round(v, 3) for v in x] if q in 'LR' else x) for q, x in g.items()}; out.append((key, bad['k'], g['k'], ref['k'], g['la'], g['ra'], g['lw'], g['rw']))
    open(R + 'sv2-geo.js', 'w').write(t[:i] + json.dumps(G, separators=(',', ':')) + ';\n'); return out
if __name__ == '__main__':
    for x in main(): print(*x)
