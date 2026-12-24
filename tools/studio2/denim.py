"""24 Dec 2026: jeans and denim, 15 garments front + back (zip STUDIO 12, unpacked to /tmp/n12). Shelf "Jeans & denim" under Clothing.
python3 denim.py cut [code ...]    python3 denim.py add    python3 denim.py geo (writes photos/p-19.txt)    then: seam.py, hem.py, legs.py, build.py"""
import sys, os, re, glob, json, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from legs import R
SHELF, SHELF_AR = 'Jeans & denim', 'الجينز والدنيم'
# code: photo number, name, Arabic, type, gender, recolour (1 = the white pair, any colour)
N = {
 'mens-straight': (1, "Men's straight jeans", 'جينز رجالي مستقيم', 'bottom', 'Men', 0),
 'womens-wide': (6, "Women's wide leg jeans", 'جينز نسائي بساق واسعة', 'bottom', 'Women', 0),
 'trucker-jacket': (12, "Men's denim trucker jacket", 'جاكيت جينز رجالي كلاسيكي', 'top', 'Men', 0),
 'mens-white': (3, "Men's plain jeans, any colour", 'جينز رجالي سادة بأي لون', 'bottom', 'Men', 1),
 'womens-straight': (7, "Women's straight jeans, light blue", 'جينز نسائي مستقيم أزرق فاتح', 'bottom', 'Women', 0),
 'oversized-jacket': (13, "Women's oversized denim jacket", 'جاكيت جينز نسائي واسع', 'top', 'Women', 0),
 'mens-black': (2, "Men's black jeans", 'جينز رجالي أسود', 'bottom', 'Men', 0),
 'mens-relaxed': (4, "Men's relaxed jeans, light blue", 'جينز رجالي مريح أزرق فاتح', 'bottom', 'Men', 0),
 'mens-slim': (5, "Men's slim jeans, dark indigo", 'جينز رجالي ضيق كحلي داكن', 'bottom', 'Men', 0),
 'womens-wide-black': (8, "Women's wide leg jeans, black", 'جينز نسائي بساق واسعة أسود', 'bottom', 'Women', 0),
 'long-skirt': (10, 'Long denim skirt', 'تنورة جينز طويلة', 'bottom', 'Women', 0),
 'mens-shorts': (11, "Men's denim shorts", 'شورت جينز رجالي', 'bottom', 'Men', 0),
 'denim-shirt': (15, 'Unisex denim shirt', 'قميص جينز للجنسين', 'top', 'Unisex', 0),
 'kids-jeans': (9, 'Kids jeans', 'جينز أطفال', 'bottom', 'Kids', 0),
 'kids-jacket': (14, 'Kids classic denim jacket', 'جاكيت جينز أطفال كلاسيكي', 'top', 'Kids', 0)}
VIEWS = ('front', 'back'); photo = lambda n, v: glob.glob(f'/tmp/n12/*/dn_{n:02d}{v[0]}_*/screen.jpeg')[0]
def do(code):
    from backs2 import prob, white
    from newprods import save, smooth
    n, name, ar, t, g, rec = N[code]; out = {}
    for v in VIEWS:
        im = cv2.imread(photo(n, v)); m = cv2.erode((prob(im) > .5).astype(np.uint8), np.ones((3, 3)))   # the outline alone: the shadow beside pale denim has the colour of the cloth
        c, l, st, _ = cv2.connectedComponentsWithStats(m); m = smooth(l == 1 + st[1:, 4].argmax(), 1.6)
        if rec: im, ok = white(im, m)
        out[v] = save(im, m, f'denim-{code}-{v}', rec)
    return out
F = '/tmp/st/denim.json'
if __name__ == '__main__' and sys.argv[1] == 'cut':
    V = json.load(open(F)) if os.path.exists(F) else {}
    for c in sys.argv[2:] or N: V[c] = do(c); print(c, V[c], flush=True)
    json.dump(V, open(F, 'w'))
if __name__ == '__main__' and sys.argv[1] == 'add':   # can run again: earlier entries are replaced
    from newprods import rw, thumb
    V = json.load(open(F)); P = json.load(open(R + 'tools/studio2/denim-pockets.json'))
    def studio(D):
        c = next(c for c in D['cats'] if c['n'] == 'Clothing'); c['subs'] = [q for q in c['subs'] if q['n'] != SHELF]; items = []
        for code, (n, name, ar, t, g, rec) in N.items():
            i = {'id': 'denim-' + code, 'n': name, 'g': g, 't': t, 'v': V[code], 'k': SHELF + '|' + name}
            if code in P: i['ar'] = P[code]
            items.append(i)
        at = next(k for k, q in enumerate(c['subs']) if q['n'] == 'Jackets & coats') + 1; c['subs'].insert(at, {'n': SHELF, 'b': 19, 'items': items}); json.dump(D, open('/tmp/svd.json', 'w'))
    D = rw('sv2-data.js', studio); f = D['ci']['Clothing']; s = open(R + f).read(); d = {SHELF + '|' + q[1]: thumb(f'/tmp/sv/denim-{code}-front.webp') for code, q in N.items()}
    for k in d: s = re.sub(',' + re.escape(json.dumps(k, ensure_ascii=False)) + ':"data:[^"]*"', '', s)
    i = s.index('"});window.dispatchEvent') + 1; open(R + f, 'w').write(s[:i] + ''.join(',' + json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v) for k, v in d.items()) + s[i:])
    s = open(R + 'ar.js').read(); T = {q[1]: q[2] for q in N.values()}; T[SHELF] = SHELF_AR
    new = ''.join(f'{json.dumps(n)}: {json.dumps(ar, ensure_ascii=False)},\n' for n, ar in T.items() if f'{json.dumps(n)}:' not in s); open(R + 'ar.js', 'w').write(s.replace('"Classic closed abaya":', new + '"Classic closed abaya":', 1)); print(len(d), 'products')
if __name__ == '__main__' and sys.argv[1] == 'geo':   # their own photo file, so the others stay as they are
    from geom import shape; from legs import load, dump
    a, G, z = load('sv2-geo.js'); G['v'] = {k: v for k, v in G['v'].items() if not k.startswith('denim-')}; off = 0
    with open(R + 'photos/p-19.txt', 'w') as o:
        for code, (n, name, ar, t, g, rec) in N.items():
            for v in VIEWS:
                f = f'/tmp/sv/denim-{code}-{v}.webp'; e = {'p': 19}
                if t == 'top':
                    s = shape(cv2.imread(f, -1)[..., 3], name, 'Jackets & coats' if 'jacket' in name else 'Shirts & blouses', g, v == 'back')
                    if s: e['ge'] = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in s.items()}
                line = f"denim-{code}-{v}\tdata:image/webp;base64,{base64.b64encode(open(f, 'rb').read()).decode()}\n"; o.write(line); e['o'] = off; e['n'] = len(line) - 1; off += len(line); G['v'][f'denim-{code}-{v}'] = e
    dump('sv2-geo.js', a, G, z); print(off // 1024, 'KB')
