"""25 Dec 2026, photo set STUDIO 20: 26 white products, most of them sewn from panels that can each have their own colour.
python3 panels.py cut [code ...]   python3 panels.py add   python3 panels.py geo [sheet] (writes photos/p-20.txt)   then: legs.py, lighter.py, build.py
Photos: /mnt/project-files/photos/studio-sets/18-20/STUDIO20.zip, unpacked to /tmp/new5/20 as s20_NNf_*.jpg and s20_NNb_*.jpg"""
import sys, os, re, glob, json, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
R = '/home/user/productory-web/'
C, SP, HO = 'Clothing', 'Sleepwear & loungewear', 'Wall art & decor'
TS, SH, SW, JK, TR = 'T-shirts & polos', 'Shirts & blouses', 'Sweatshirts & hoodies', 'Jackets & coats', 'Trousers & shorts'
# code: number of the photo, name, Arabic, category, shelf, type, gender
N = {
 'overshirt': (1, 'Half and half overshirt', 'قميص خارجي من نصفين', C, SH, 'top', 'Men'),
 'side-shirt': (2, 'Short sleeve shirt with side panel', 'قميص بأكمام قصيرة وقطعة جانبية', C, SH, 'top', 'Men'),
 'yoke-jacket': (3, 'Hooded zip jacket with shoulder panel', 'جاكيت بسحاب وغطاء رأس وقطعة على الكتفين', C, JK, 'top', 'Men'),
 'patchwork-jacket': (4, 'Patchwork jacket', 'جاكيت بقطع متجاورة', C, JK, 'top', 'Men'),
 'biker-jacket': (5, 'Asymmetric zip jacket', 'جاكيت بسحاب مائل', C, JK, 'top', 'Women'),
 'jean-jacket': (6, 'Cropped jean jacket with panels', 'جاكيت جينز قصير بقطع', C, JK, 'top', 'Women'),
 'curved-tee': (7, 'Oversized T-shirt with curved panels', 'تيشيرت واسع بقطع منحنية', C, TS, 'top', 'Unisex'),
 'rugby-sweatshirt': (8, 'Rugby collar sweatshirt', 'سويت شيرت بياقة رجبي', C, SW, 'top', 'Unisex'),
 'knit-polo': (9, 'Knitted half zip polo', 'بولو تريكو بنصف سحاب', C, TS, 'top', 'Men'),
 'collar-polo': (10, 'Polo with contrast collar', 'بولو بياقة بلون مختلف', C, TS, 'top', 'Men'),
 'knit-jumper': (11, 'Patchwork knit jumper', 'بلوفر تريكو بقطع متجاورة', C, SW, 'top', 'Unisex'),
 'side-trousers': (12, 'Wide leg trousers with side panel', 'بنطلون واسع بقطعة جانبية', C, TR, 'bottom', 'Women'),
 'side-joggers': (13, 'Joggers with side panel', 'بنطلون جوغر بقطعة جانبية', C, TR, 'bottom', 'Men'),
 'long-jacket': (14, 'Collarless long open jacket', 'جاكيت طويل مفتوح بدون ياقة', C, JK, 'top', 'Women'),
 'crop-top': (15, 'Cropped sleeveless top', 'توب قصير بدون أكمام', C, TS, 'top', 'Women'),
 'straight-trousers': (16, 'High waist straight trousers', 'بنطلون مستقيم بخصر عالٍ', C, TR, 'bottom', 'Women'),
 'linen-robe': (17, 'Linen kimono robe with border', 'روب كيمونو كتان بحافة', C, SP, 'top', 'Women'),
 'linen-trousers': (18, 'Wide linen trousers', 'بنطلون كتان واسع', C, TR, 'bottom', 'Women'),
 'ruffle-camisole': (19, 'Ruffle camisole top', 'توب بحمالات رفيعة وكشكش', C, SP, 'top', 'Women'),
 'ruffle-shorts': (20, 'Ruffle pyjama shorts', 'شورت بيجاما بكشكش', C, SP, 'bottom', 'Women'),
 'shoulder-blouse': (21, 'Off shoulder linen blouse', 'بلوزة كتان مكشوفة الكتفين', C, SH, 'top', 'Women'),
 'linen-shorts': (22, 'Linen drawstring shorts', 'شورت كتان برباط', C, TR, 'bottom', 'Women'),
 'lace-tank': (23, 'Ribbed tank top with lace trim', 'توب مضلع بدون أكمام بحافة دانتيل', C, TS, 'top', 'Women'),
 'satin-trousers': (24, 'Satin pyjama trousers', 'بنطلون بيجاما ساتان', C, SP, 'bottom', 'Women'),
 'eye-mask': (25, 'Satin eye mask', 'قناع نوم ساتان', C, SP, 'flat', ''),
 'large-canvas': (26, 'Large framed canvas 60 x 90 cm', 'لوحة قماش كبيرة بإطار 60 × 90 سم', HO, 'Wall art & prints', 'print', '')}
OUT = ()   # left out
views = lambda c: ('front',) if N[c][0] > 24 else ('front', 'back')
def do(code):
    from backs2 import cut, white
    from newprods import save
    v = {}
    for view in views(code):
        im = cv2.imread(glob.glob(f'/tmp/new5/20/s20_{N[code][0]:02d}{view[0]}_*.jpg')[0]); m = cut(im); w, ok = white(im, m) if code != 'large-canvas' else (im, 1)
        if code != 'large-canvas':   # the blue backdrop still showing between the legs or under an arm
            q = cv2.GaussianBlur(w, (0, 0), 1.5).astype(int); b = ((q[..., 0] - q[..., 2] > 13) & (m > .02)).astype(np.uint8); n, l, s, _ = cv2.connectedComponentsWithStats(b)
            for i in range(1, n):
                if s[i, 4] > 60: m[cv2.dilate((l == i).astype(np.uint8), np.ones((5, 5))) > 0] = 0
            n, l, s, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8))
            for i in range(1, n):
                if s[i, 4] < 4000: m[l == i] = 0
        v[view] = save(w, m, f'pan-{code}-{view}', 1)
    return v
if __name__ == '__main__' and sys.argv[1] == 'cut':
    F = '/tmp/st/panels.json'; V = json.load(open(F)) if os.path.exists(F) else {}
    for c in sys.argv[2:] or N: V[c] = do(c); print(c, V[c], flush=True); json.dump(V, open(F, 'w'))
if __name__ == '__main__' and sys.argv[1] == 'add':   # can run again: earlier entries are replaced
    from newprods import rw, thumb
    V = json.load(open('/tmp/st/panels.json')); mine = [i for i in N if i not in OUT]
    def studio(D):
        cl = next(c for c in D['cats'] if c['n'] == C)
        if not any(q['n'] == TR for q in cl['subs']): cl['subs'].insert(next(i for i, q in enumerate(cl['subs']) if q['n'].startswith('Jeans')) + 1, {'n': TR, 'b': 1, 'items': []})
        for c in D['cats']:
            for q in c['subs']: q['items'] = [i for i in q['items'] if not i['id'].startswith('pan-')]
        for code in mine:
            _, n, ar, cat, sh, t, g = N[code]; c = next(c for c in D['cats'] if c['n'] == cat); q = next(q for q in c['subs'] if q['n'] == sh)['items']
            assert not any(o['n'] == n for s in c['subs'] for o in s['items']), n
            q.insert(min(2 + sum(o['id'].startswith('pan-') for o in q), len(q)), {'id': 'pan-' + code, 'n': n, 'g': g, 't': t, 'v': V[code], 'k': sh + '|' + n})
        json.dump(D, open('/tmp/svd.json', 'w'))
    D = rw('sv2-data.js', studio)
    for cat in (C, HO):
        f = D['ci'][cat]; s = open(R + f).read(); d = {N[k][4] + '|' + N[k][1]: thumb(f'/tmp/sv/pan-{k}-front.webp') for k in mine if N[k][3] == cat}
        for k in d: s = re.sub(',' + re.escape(json.dumps(k, ensure_ascii=False)) + ':"data:[^"]*"', '', s)
        i = s.index('"});window.dispatchEvent') + 1; open(R + f, 'w').write(s[:i] + ''.join(',' + json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v) for k, v in d.items()) + s[i:])
    s = open(R + 'ar.js').read(); T = {N[k][1]: N[k][2] for k in mine}; T[TR] = 'البناطيل والشورتات'
    new = ''.join(f'{json.dumps(n)}: {json.dumps(ar, ensure_ascii=False)},\n' for n, ar in T.items() if f'{json.dumps(n)}:' not in s); open(R + 'ar.js', 'w').write(s.replace('"Classic closed abaya":', new + '"Classic closed abaya":', 1)); print(len(mine), 'products')
def corner(a, b, c): u, w = b - a, c - b; return float(u @ w) < .5 * np.hypot(*u) * np.hypot(*w)
def parts(code, v, im, ge):
    """the panels of one photo as ge.Q: every inside line is pulled onto the seam, then sleeves and parts are kept apart"""
    from panel_lines import LINES
    from hoodparts import maps, snap
    k = f'{code}-{v}'
    if k not in LINES: return None
    m = im[..., 3]; H, W = m.shape; a = m[..., None] / 255.; rgb = (im[..., :3] * a + 225 * (1 - a)).astype(np.uint8); s = maps(rgb, m); core = cv2.erode(m, np.ones((9, 9))) > 128; sl = np.zeros((H, W), np.uint8); M = {}
    for K in 'LR':
        if ge.get(K): cv2.fillPoly(sl, [np.int32(np.array(ge[K]).reshape(-1, 2) * [W, H])], 1)
    for key, where, P in LINES[k]:
        P = np.float32(P) / 900; ok = [core[min(int(y * H), H - 1), min(int(x * W), W - 1)] if 0 <= x < 1 and 0 <= y < 1 else False for x, y in P]; q = []; i = 0; n = len(P)
        while i < n:
            j = i
            while j + 1 < n and (ok[j] or ok[j + 1]) and np.hypot(*(P[j + 1] - P[j])) < .7 and not (P[j + 1][1] in (0, 1) or P[j][1] in (0, 1)) and not (j > i and corner(P[j - 1], P[j], P[j + 1])): j += 1
            if j > i: q += [tuple(x) for x in snap(s, P[i:j + 1], 'P', W * .008)]
            else: q.append(tuple(P[i] * [W, H]))
            i = j if j > i and j + 1 < n and (ok[j] and ok[j + 1]) else j + 1
        x = np.zeros((H, W), np.uint8); cv2.fillPoly(x, [np.int32(q)], 1); x = x & (sl if where == 's' else 1 - sl if where == 'b' else 1); M.setdefault(key, []).append(x)
    M = {k: np.maximum.reduce(v) for k, v in M.items()}
    if 'r' in M: M['p'] = M['p'] & (1 - M['r']) if 'p' in M else None; M['h'] = M['h'] & (1 - M['r']) if 'h' in M else None
    if M.get('h') is not None and M.get('p') is not None: M['p'] = M['p'] & (1 - M['h'])
    Q = {}; near = cv2.dilate(m, np.ones((9, 9))) > 60
    for k, x in M.items():
        if x is None: continue
        x = cv2.morphologyEx(x & near, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); L = []
        for c in cv2.findContours(x, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0]:
            if cv2.contourArea(c) < 150: continue
            L.append([round(float(v) / b, 4) for p in cv2.approxPolyDP(c, .9, True)[:, 0] for v, b in ((p[0], W), (p[1], H))])
        if L: Q[k] = L
    return Q
def sleeve(k, m, ge):
    """sleeves placed by hand"""
    from panel_lines import SLEEVE
    from hoodparts import arms
    H, W = m.shape; A = []
    for K, P in zip('LR', SLEEVE[k]):
        if not P: continue
        P = np.array(P) / 900; far = -.03 if K == 'L' else 1.03; ge[K] = [round(float(v), 3) for p in [(P[0][0], P[0][1] - .06), *P, (P[-1][0], 1), (far, 1), (far, P[0][1] - .06)] for v in p]; A.append(('A', P[[0, 2, 4, 9]]))
    if len(A) == 2: arms(m, A, ge)
def look(o, ge):
    from hoodparts import show
    a = o[..., 3]; rgb = (o[..., :3] * (a[..., None] / 255.) + 225 * (1 - a[..., None] / 255.)).astype(np.uint8); ge.setdefault('Q', {}); return show(rgb, a, ge)
if __name__ == '__main__' and sys.argv[1] == 'geo':   # their own photo file, so the others stay as they are
    from geom import shape; from legs import load, dump; from seam import refine; from panel_lines import SLEEVE
    V = json.load(open('/tmp/st/panels.json')); a, G, z = load('sv2-geo.js'); G['v'] = {k: v for k, v in G['v'].items() if not k.startswith('pan-')}; off = 0; S = []
    with open(R + 'photos/p-20.txt', 'w') as o:
        for code, (_, n, ar, cat, sh, t, g) in N.items():
            if code in OUT: continue
            for v in views(code):
                f = f'/tmp/sv/pan-{code}-{v}.webp'; e = {'p': 20}; im = cv2.imread(f, -1); m = im[..., 3]
                if t == 'top':
                    s = shape(np.where(np.arange(len(m))[:, None] < 745, m, 0).astype(np.uint8) if code == 'jean-jacket' else m, n, sh, g, v == 'back')   # its arms are longer than the body
                    if s:
                        s = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in s.items()}
                        r = refine(cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2GRAY), m, s, n)
                        if r: r.pop('q'); s.update(r); s['U'] = 1
                        if code == 'shoulder-blouse' and s.get('lc'): s['lc'] = [s['lc'][0] + .022, s['lc'][1] - .05]; s['rc'] = [s['rc'][0] - .022, s['rc'][1] - .05]   # puff sleeves: the fullest part
                        if f'{code}-{v}' in SLEEVE: sleeve(f'{code}-{v}', m, s)
                        e['ge'] = s
                q = parts(code, v, im, e.get('ge') or {})
                if q: e.setdefault('ge', {})['Q'] = q
                if len(sys.argv) > 2 and e.get('ge'): S.append((code + ' ' + v, look(im, json.loads(json.dumps(e['ge'])))))
                line = f"pan-{code}-{v}\tdata:image/webp;base64,{base64.b64encode(open(f, 'rb').read()).decode()}\n"; o.write(line); e['o'] = off; e['n'] = len(line) - 1; off += len(line); G['v'][f'pan-{code}-{v}'] = e
    dump('sv2-geo.js', a, G, z); print(off // 1024, 'KB')
    for i in range(0, len(S), 8):
        B = [cv2.resize(x, (600, 600), interpolation=cv2.INTER_AREA) for _, x in S[i:i + 8]]
        for b, (k, _) in zip(B, S[i:i + 8]): cv2.putText(b, k, (6, 20), 0, .6, (0, 0, 200), 2)
        B += [np.full((600, 600, 3), 255, np.uint8)] * (8 - len(B)); cv2.imwrite(f'{sys.argv[2]}{i // 8}.png', np.vstack([np.hstack(B[:4]), np.hstack(B[4:])]))
